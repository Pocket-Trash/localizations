import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

/** Repository the writer trusts. */
const repository = "Pocket-Trash/localizations";
/** Package the writer marks, from the root manifest. */
const packageName = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
).name;
/** Writer command under test. */
const writer = fileURLToPath(
  new URL("../scripts/dependabot-changeset.mjs", import.meta.url),
);

/**
 * Drives the real writer command against a fake GitHub API and records writes.
 * @param t - Test lifecycle.
 * @param mode - GitHub scenario.
 * @param env - Environment overrides; `undefined` removes a variable.
 * @returns Command result and observed requests.
 */
function scenario(t, mode, env = {}) {
  const directory = mkdtempSync(join(tmpdir(), "dependabot-writer-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const log = join(directory, "requests.json");
  const bootstrap = `
    import {writeFileSync} from 'node:fs';
    const mode=process.env.WRITER_CASE,calls=[];let reads=0;
    const repo=${JSON.stringify(repository)},pkg=${JSON.stringify(packageName)},head='a'.repeat(40),base='b'.repeat(40);
    const mergeBase='9'.repeat(40);
    const marker='---\\n"'+pkg+'": patch\\n---\\n\\nRefresh compatible dependencies.\\n';
    const pull={state:'open',user:{login:'dependabot[bot]',type:'Bot'},base:{ref:'main',sha:base,repo:{id:1,full_name:repo}},head:{ref:'dependabot/npm_and_yarn/example',sha:head,repo:{id:1,full_name:repo,fork:false}}};
    if(mode==='fork')pull.head.repo.fork=true;
    if(mode==='missingRepoId'){delete pull.base.repo.id;delete pull.head.repo.id;}
    if(mode==='wrongRepo')pull.head.repo.full_name='someone/fork';
    if(mode==='wrongBase')pull.base.ref='release';
    if(mode==='wrongAuthor')pull.user.login='someone';
    if(mode==='rebasedMarker')pull.head.sha='c'.repeat(40);
    globalThis.fetch=async(url,options)=>{
      if(!url.startsWith('https://api.github.com/repos/'+repo+'/'))throw new Error('Unexpected API host');
      const u=new URL(url),p=u.pathname.slice(('/repos/'+repo).length),method=options.method||'GET';
      const body=options.body&&JSON.parse(options.body);calls.push({path:p,method,body});
      writeFileSync(process.env.WRITER_LOG,JSON.stringify(calls));
      if(mode==='refConflict'&&method==='PATCH')return new Response(null,{status:422});
      if(mode==='apiFailure')return new Response(null,{status:403});
      if(mode==='readOnly'&&method!=='GET')return new Response(null,{status:403});
      if(p==='/pulls/1')return Response.json(mode==='stale'&&reads++>0?{...pull,head:{...pull.head,sha:'c'.repeat(40)}}:pull);
      if(p==='/pulls/1/files'){
        const files=mode==='lockOnly'?[{filename:'pnpm-lock.yaml',status:'modified'}]:[{filename:'package.json',status:'modified'}];
        if(mode==='path')files.push({filename:'.github/workflows/ci.yml',status:'modified'});
        if(mode==='nestedManifest')files.push({filename:'packages/example/package.json',status:'modified'});
        if(['humanMarker','humanMajor','otherPackageMarker'].includes(mode))files.push({filename:'.changeset/human.md',status:'added'});
        if(['generatedMarker','rebasedMarker','appMarkerCommit','legacyMarkerCommit'].includes(mode))files.push({filename:'.changeset/dependabot-1.md',status:'added'});
        return Response.json(files);
      }
      if(p==='/compare/'+base+'...'+pull.head.sha)return Response.json({merge_base_commit:{sha:mode==='badMergeBase'?'invalid':mergeBase}});
      if(p.startsWith('/contents/')){
        const name=decodeURIComponent(p.slice('/contents/'.length));let text;
        if(name==='.changeset/human.md')text=mode==='otherPackageMarker'?marker.replace(pkg,'@pocket-trash/other'):marker;
        else if(name.startsWith('.changeset/'))text=mode==='rebasedMarker'?marker.replace('Refresh','Stale'):marker;
        else { const ref=u.searchParams.get('ref');if(ref===base&&mode!=='releasedBase')throw new Error('Read the base tip');
          const manifest={name:mode==='wrongName'?'other':pkg,version:ref===base?'0.2.0':'0.1.0',dependencies:{example:ref===mergeBase?(mode==='preOne'?'0.1.0':'1.2.3'):mode==='preOne'?'0.2.0':mode==='unsafeVersion'?'9007199254740992.1.0':mode==='major'||mode==='humanMajor'?'2.0.0':mode==='unknownVersion'?'latest':mode==='patch'?'1.2.4':'1.3.0'}};
          if(ref!==mergeBase&&mode==='unrelatedManifest')manifest.scripts={install:'unsafe'};
          if(ref!==mergeBase&&mode==='removeDependency')manifest.dependencies={};
          text=JSON.stringify(manifest);
        }
        return Response.json({encoding:'base64',content:Buffer.from(text).toString('base64')});
      }
      if(p==='/pulls/1/commits'){
        const commits=[{author:{login:mode==='humanCommit'?'maintainer':'dependabot[bot]'},commit:{message:'Bump example'}}];
        const login={appMarkerCommit:'pocket-trash-changesets[bot]',legacyMarkerCommit:'github-actions[bot]'}[mode];
        if(login)commits.push({author:{login},commit:{message:'chore: mark dependency update [dependabot skip]'}});
        return Response.json(commits);
      }
      if(method==='GET'&&p.startsWith('/git/commits/'))return Response.json({tree:{sha:'d'.repeat(40)}});
      if(p==='/git/blobs')return Response.json({sha:mode==='badGitObject'?'invalid':'e'.repeat(40)});
      if(p==='/git/trees')return Response.json({sha:'f'.repeat(40)});
      if(p==='/git/commits')return Response.json({sha:'1'.repeat(40)});
      if(method==='PATCH'&&p.startsWith('/git/refs/heads/'))return Response.json({object:{sha:'1'.repeat(40)}});
      throw new Error('Unexpected API request '+method+' '+p);
    };
  `;
  const result = spawnSync(
    process.execPath,
    [
      "--import",
      `data:text/javascript,${encodeURIComponent(bootstrap)}`,
      writer,
    ],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        GITHUB_REPOSITORY: repository,
        PR_NUMBER: "1",
        GITHUB_TOKEN: "fixture-secret",
        MARKER_AUTHOR: "pocket-trash-changesets[bot]",
        WRITER_CASE: mode,
        WRITER_LOG: log,
        ...env,
      },
    },
  );
  const calls = existsSync(log) ? JSON.parse(readFileSync(log, "utf8")) : [];
  assert.ok(!result.stderr.includes("fixture-secret"));
  return { result, calls };
}

test("writer creates only a deterministic patch marker with a non-forcing head lease", (t) => {
  const { result, calls } = scenario(t, "valid");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(
    calls.find((c) => c.path === "/git/blobs").body.content,
    `---\n"${packageName}": patch\n---\n\nRefresh compatible dependencies.\n`,
  );
  assert.deepEqual(calls.find((c) => c.path === "/git/trees").body.tree, [
    {
      path: ".changeset/dependabot-1.md",
      mode: "100644",
      type: "blob",
      sha: "e".repeat(40),
    },
  ]);
  assert.deepEqual(calls.at(-1).body, { sha: "1".repeat(40), force: false });
  const commit = calls.find(
    (c) => c.method === "POST" && c.path === "/git/commits",
  ).body;
  assert.deepEqual(commit.parents, ["a".repeat(40)]);
  assert.match(commit.message, /\[dependabot skip\]/);
});

test("writer rejects a spoofed Dependabot author", (t) => {
  const { result } = scenario(t, "wrongAuthor");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /actual Dependabot/);
});

for (const mode of [
  "fork",
  "wrongRepo",
  "wrongBase",
  "wrongAuthor",
  "path",
  "nestedManifest",
  "wrongName",
  "lockOnly",
  "major",
  "unknownVersion",
  "unrelatedManifest",
  "removeDependency",
  "humanCommit",
  "stale",
  "apiFailure",
  "badGitObject",
  "preOne",
  "unsafeVersion",
  "missingRepoId",
  "badMergeBase",
  "legacyMarkerCommit",
  "readOnly",
]) {
  test(`writer blocks ${mode} without updating the branch`, (t) => {
    const { result, calls } = scenario(t, mode);
    assert.equal(result.status, 1);
    assert.ok(!calls.some((c) => c.method === "PATCH"));
  });
}
test("writer rejects a leftover GITHUB_TOKEN marker commit", (t) => {
  const { result } = scenario(t, "legacyMarkerCommit");
  assert.match(result.stderr, /Unrelated human commits/);
});
for (const mode of [
  "humanMarker",
  "generatedMarker",
  "humanMajor",
  "appMarkerCommit",
]) {
  test(`writer preserves ${mode} without duplicate marker writes`, (t) => {
    const { result, calls } = scenario(t, mode);
    assert.equal(result.status, 0, result.stderr);
    assert.ok(calls.every((c) => c.method === "GET"));
  });
}
test("a Changeset for another package does not release this one", (t) => {
  const { result, calls } = scenario(t, "otherPackageMarker");
  assert.equal(result.status, 0, result.stderr);
  assert.ok(calls.some((c) => c.method === "PATCH"));
});
test("writer qualifies against the merge base after main releases a version", (t) => {
  const { result } = scenario(t, "releasedBase");
  assert.equal(result.status, 0, result.stderr);
});
test("writer accepts a compatible patch", (t) => {
  const { result } = scenario(t, "patch");
  assert.equal(result.status, 0, result.stderr);
});
test("writer regenerates its existing marker against a rebased current head", (t) => {
  const { result, calls } = scenario(t, "rebasedMarker");
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(
    calls.find((c) => c.method === "POST" && c.path === "/git/commits").body
      .parents,
    ["c".repeat(40)],
  );
  assert.equal(calls.find((c) => c.path === "/git/trees").body.tree.length, 1);
});
test("a racing head update is rejected by GitHub's non-forcing ref update", (t) => {
  const { result, calls } = scenario(t, "refConflict");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /HTTP 422/);
  assert.equal(calls.at(-1).body.force, false);
});

for (const [name, value] of [
  ["missing", undefined],
  ["non-bot", "maintainer"],
]) {
  test(`writer fails closed with a ${name} marker author before any API call`, (t) => {
    const { result, calls } = scenario(t, "valid", { MARKER_AUTHOR: value });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Invalid writer/);
    assert.equal(calls.length, 0);
  });
}
test("writer fails closed for another repository before any API call", (t) => {
  const { result, calls } = scenario(t, "valid", {
    GITHUB_REPOSITORY: "Pocket-Trash/pocket-trash",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Invalid writer/);
  assert.equal(calls.length, 0);
});
test("writer fails closed when the minted App is not the expected marker author", (t) => {
  const { result, calls } = scenario(t, "valid", {
    MINTED_APP_SLUG: "other-app",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Minted App/);
  assert.equal(calls.length, 0);
});
test("writer accepts the minted App that matches the marker author", (t) => {
  const { result } = scenario(t, "valid", {
    MINTED_APP_SLUG: "pocket-trash-changesets",
  });
  assert.equal(result.status, 0, result.stderr);
});
