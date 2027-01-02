type DotPaths<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends object
      ? `${K}.${DotPaths<T[K]>}`
      : never;
}[keyof T & string];

type DeepPartial<T> = {
  readonly [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]>;
};

export type CompleteLocalizationResource = Readonly<{
  discord: {
    tickets: {
      prompt: string;
      bug: string;
      feature: string;
      priority: string;
      noPriority: string;
      urgent: string;
      high: string;
      medium: string;
      low: string;
      staffNote: string;
      created: string;
      retry: string;
      unavailable: string;
    };
  };
  app: {
    name: string;
  };
  action: {
    cancel: string;
    save: string;
  };
  error: {
    generic: string;
  };
  locale: {
    current: string;
  };
  catalog: {
    fountainPenFillingMechanisms: {
      cartridgeConverter: string;
      screwPiston: string;
      buttonPiston: string;
      springLoadedPiston: string;
      vacuumPlunger: string;
      eyedropper: string;
      bulkfiller: string;
      pneumatic: string;
      lever: string;
      crescent: string;
    };
    markets: {
      global: string;
    };
    penNoseProfiles: {
      cone: string;
      round: string;
      step: string;
    };
    penPartRoles: {
      actuator: string;
      clip: string;
      mechanism: string;
      tip: string;
      topCap: string;
    };
    productTypes: {
      "fountain-pen": string;
      ink: string;
      nib: string;
      pen: string;
      "pen-actuator": string;
      "pen-clip": string;
      "pen-mechanism": string;
      "pen-tip": string;
      "pen-top-cap": string;
      refill: string;
    };
    refillCompatibilityGroups: {
      energel: string;
      parkerG2: string;
      pilotG2: string;
    };
  };
  web: {
    agentMarkdown: {
      imageOriginal: string;
      imageLinksExpire: string;
      filesOnWebsite: string;
      llms: {
        summary: string;
        markdownHelp: string;
        pages: string;
        api: string;
        apiReference: string;
        openApi: string;
      };
      makerMap: {
        description: string;
        view: string;
        emptyView: string;
      };
      refillCompare: {
        description: string;
      };
    };
    fountainPen: {
      productType: string;
      create: string;
      fillingAndFit: string;
      fillingMechanisms: string;
      connectorFamily: string;
      cartridgeConverterLength: string;
      nibAndSectionOptions: string;
      nibConstruction: string;
      compatibleNibModels: string;
      defaultNibModel: string;
      noIncludedNib: string;
      addNibOption: string;
      removeNibOption: string;
      sectionOptions: string;
      sectionOptionsHelp: string;
      addSection: string;
      editSection: string;
      removeSection: string;
      sectionName: string;
      includedNib: string;
      bodyAndCapabilities: string;
      bodySilhouette: string;
      crossSection: string;
      facetCount: string;
      formFactor: string;
      capClosure: string;
      nibDeployment: string;
      finialProfiles: string;
      finialProfile: string;
      addFinialProfile: string;
      removeFinialProfile: string;
      postable: string;
      postableHelp: string;
      ownerReplaceableNib: string;
      hasClip: string;
      hasInkWindow: string;
      capabilityNotes: string;
      appearanceHelp: string;
      nibSetup: string;
      fittedSection: string;
      installedNib: string;
      defaultNib: string;
      ownedNib: string;
      noNib: string;
      addNib: string;
      addNibAndUse: string;
      nibAdded: string;
      inlineNibSaveError: string;
      sectionWithoutNib: string;
      incompatibleNib: string;
      confirmCustomization: string;
      customizationHelp: string;
      alreadyInstalled: string;
      unavailableNib: string;
      sectionRequired: string;
      proprietaryMountMaker: string;
      options: {
        length: {
          short: string;
          long: string;
          shortAndLong: string;
        };
        construction: {
          exposed: string;
          hooded: string;
          semiHooded: string;
          inlaid: string;
          integral: string;
        };
        silhouette: {
          cylindrical: string;
          cigar: string;
          tapered: string;
          reverseTapered: string;
        };
        crossSection: {
          round: string;
          faceted: string;
        };
        formFactor: {
          standard: string;
          pocket: string;
          desk: string;
        };
        capClosure: {
          screw: string;
          snap: string;
          magnetic: string;
          bayonet: string;
          capless: string;
        };
        deployment: {
          fixed: string;
          pushButton: string;
          twist: string;
          bolt: string;
          hybrid: string;
        };
      };
    };
    ink: {
      productType: string;
      create: string;
      details: string;
      nameHelp: string;
      line: string;
      lineHelp: string;
      newLine: string;
      colorCode: string;
      colorCodeHelp: string;
      primaryColor: string;
      secondaryColor: string;
      chemistry: string;
      waterResistance: string;
      properties: string;
      limitedEdition: string;
      releaseYear: string;
      cautions: string;
      cautionsHelp: string;
      availableAs: string;
      containerTypes: string;
      containerTypesHelp: string;
      bottleSizes: string;
      sampleSizes: string;
      sizeMl: string;
      addSize: string;
      removeSize: string;
      colorFamily: string;
      lineAndMaker: string;
      containerKind: {
        bottle: string;
        cartridges: string;
        sample: string;
      };
      containerWithVolume: {
        bottle: string;
        sample: string;
      };
      cartridgeTypes: string;
      connector: string;
      cartridgeLength: string;
      cartridgeLengths: {
        short: string;
        long: string;
      };
      addCartridges: string;
      removeCartridges: string;
      cartridgesWithConnector: string;
      cartridgesWithConnectorAndLength: string;
      linePage: {
        eyebrow: string;
        inkCount: string;
        documentTitle: string;
        notFound: string;
      };
      makerLines: {
        heading: string;
        lineCount: string;
      };
      owned: {
        container: string;
        other: string;
        otherKind: string;
        volume: string;
        listedContainers: string;
        amountLeft: string;
        amountLeftHelp: string;
        notSet: string;
        pensInked: string;
        filledFrom: {
          bottle: string;
          sample: string;
          cartridges: string;
          other: string;
        };
        inkedSince: string;
      };
      fillLevel: {
        unopened: string;
        moreThanHalf: string;
        aboutHalf: string;
        lessThanHalf: string;
        empty: string;
      };
      pen: {
        heading: string;
        notInked: string;
        inkPen: string;
        changeInk: string;
        cleanPen: string;
        history: string;
        inkedOn: string;
        daysInked: string;
        cardInked: string;
      };
      inkDialog: {
        title: string;
        ink: string;
        from: string;
        notRecorded: string;
        inkedOn: string;
        cleanedOn: string;
        notes: string;
        notesHelp: string;
        inkedTitle: string;
        inkedBody: string;
        cleanAndInk: string;
        notListed: string;
        addToCatalog: string;
        inked: string;
        cartridgeMismatch: string;
        cartridgeOnlyMismatch: string;
        cartridgeTooLong: string;
        cartridgeOnlyTooLong: string;
      };
      cleanDialog: {
        title: string;
        body: string;
        cleaned: string;
      };
      history: {
        title: string;
        ink: string;
        inked: string;
        cleaned: string;
        days: string;
        notes: string;
        fromItem: string;
        current: string;
        empty: string;
        rangeCurrent: string;
        range: string;
        editInking: string;
        deleteInking: string;
        editTitle: string;
        deleteConfirm: string;
        updated: string;
        deleted: string;
      };
      currentlyInked: {
        title: string;
        penCount: string;
        pen: string;
        ink: string;
        inked: string;
        days: string;
        empty: string;
        emptyLink: string;
      };
      errors: {
        inkingOpen: string;
        cleanedBeforeInked: string;
        penNotOwned: string;
        invalidSource: string;
        inkInUse: string;
        invalidInk: string;
        detailRequired: string;
        secondaryColorSame: string;
        containerVolumeRequired: string;
        cartridgeVolume: string;
        containerDuplicate: string;
        cartridgeFields: string;
        cartridgeDuplicate: string;
        invalidConnector: string;
        tooManyContainers: string;
        tooManyProperties: string;
        releaseYear: string;
        noMaterials: string;
      };
      options: {
        chemistry: {
          dye: string;
          pigment: string;
          ironGall: string;
        };
        waterResistance: {
          none: string;
          resistant: string;
          waterproof: string;
        };
        property: {
          shimmer: string;
          sheen: string;
          shading: string;
          scented: string;
          fluorescent: string;
          fastDrying: string;
          lubricated: string;
          freezeResistant: string;
          document: string;
          notForFountainPens: string;
        };
        limitedEdition: {
          unknown: string;
          yes: string;
          no: string;
        };
      };
    };
    nib: {
      model: string;
      productType: string;
      create: string;
      specification: string;
      form: string;
      standard: string;
      completeUnit: string;
      manufacturerSizeCode: string;
      sizeFamily: string;
      mountingInterface: string;
      offeredWidths: string;
      writingWidth: string;
      defaultFeedAndHousing: string;
      defaultFeedMaterial: string;
      defaultHousingMaterial: string;
      feedAndHousing: string;
      feedMaterial: string;
      feedNotes: string;
      housingMaterial: string;
      baseMaterialHelp: string;
      widthHelp: string;
      mountHelp: string;
      plating: string;
      offeredPlatingStyles: string;
      offeredPlatingMetals: string;
      platingStyle: string;
      platingMetal: string;
      bodyCoating: string;
      tinesCoating: string;
      natural: string;
      platingHelp: string;
      styles: {
        unplated: string;
        full: string;
        partial: string;
        twoTone: string;
        reverseTwoTone: string;
      };
      componentMaterials: {
        plastic: string;
        ebonite: string;
        metal: string;
      };
      mountKind: {
        standard: string;
        proprietary: string;
      };
      validation: {
        baseMaterial: string;
        width: string;
        unplated: string;
        full: string;
        zones: string;
        offering: string;
        proprietaryMountMaker: string;
      };
    };
    site: {
      name: string;
    };
    search: {
      directory: {
        collectionItemsPlaceholder: string;
        collectionsPlaceholder: string;
        makersPlaceholder: string;
        materialsPlaceholder: string;
        productsPlaceholder: string;
        resourcesPlaceholder: string;
      };
      error: string;
      label: string;
      loading: string;
      minimumLength: string;
      modal: {
        navigate: string;
        openResults: string;
        openSearch: string;
        seeAllResults: string;
      };
      noResults: string;
      pagination: {
        firstPage: string;
        goToPage: string;
        lastPage: string;
        nextPage: string;
        pageStatus: string;
        previousPage: string;
      };
      placeholder: string;
      resultsCount: string;
      tabs: {
        all: string;
        collections: string;
        makers: string;
        materials: string;
        people: string;
        products: string;
        resources: string;
      };
      title: string;
      types: {
        collection: string;
        collectionItem: string;
        maker: string;
        material: string;
        materialDetail: string;
        person: string;
        product: string;
        resource: string;
      };
    };
    collectionItemMetadata: {
      addDisclosure: string;
      editDisclosure: string;
      title: string;
      public: string;
      private: string;
      publicStatus: string;
      privateStatus: string;
      viewPublicVersion: string;
      publicVersionTitle: string;
      closePublicVersion: string;
      grail: string;
      favorite: string;
      wantToSell: string;
      wantToTrade: string;
      sold: string;
      pricePaid: string;
      priceSold: string;
      amount: string;
      currency: string;
      paidIsPublic: string;
      soldIsPrivate: string;
      saleDate: string;
      notes: string;
      addNote: string;
      editNote: string;
      deleteNote: string;
      noteName: string;
      noteContent: string;
      noteVisibility: string;
      saveNote: string;
      moveNoteUp: string;
      moveNoteDown: string;
      deleteNoteConfirmation: string;
      noNotes: string;
      publicHidden: string;
      collectionPrivateWarning: string;
      itemPrivateWarning: string;
      unapprovedWarning: string;
      unavailableWarning: string;
      ownerOnlyError: string;
      statusError: string;
      noteNameError: string;
      duplicateNoteNameError: string;
      noteContentError: string;
      notePositionError: string;
      moneyPairError: string;
      moneyAmountError: string;
      moneyCurrencyError: string;
      soldPriceError: string;
      saleDateError: string;
      saveError: string;
    };
    collectionItemStatusTrends: {
      title: string;
      chartLabel: string;
      tableLabel: string;
      status: string;
      assignments: string;
      percentage: string;
      unstatused: string;
      overlap: string;
      select: string;
      clearSelection: string;
      results: string;
      empty: string;
      error: string;
      loading: string;
      approximateCount: string;
      exactPublicCount: string;
      anonymousProducts: string;
      anonymousProductCount: string;
      privacy: string;
      publicOnly: string;
      soldNoPublicPage: string;
    };
    trends: {
      activity: string;
      activityChartLabel: string;
      activityDate: string;
      activityPrivacy: string;
      activityRange: string;
      acquisitions: string;
      addedToPocketTrash: string;
      allMakers: string;
      allMaterials: string;
      allMaterialSpecifics: string;
      allProductTypes: string;
      allProducts: string;
      approximateCollectors: string;
      approximateItems: string;
      catalogProducts: string;
      catalogRecordsAdded: string;
      catalogMaterials: string;
      catalogMaterialsChartLabel: string;
      chartLabel: string;
      collectionItems: string;
      collectionItemsChartLabel: string;
      collectionItemsEmpty: string;
      collectionItemsError: string;
      collectionItemsPrivacy: string;
      collectionItemsStale: string;
      collectionItemsSuppressed: string;
      collectionItemsSuppressedEmpty: string;
      collectionMaterials: string;
      collectionMaterialsChartLabel: string;
      collectorMaterials: string;
      collectorMaterialsChartLabel: string;
      collectors: string;
      collectorsChartLabel: string;
      coverage: string;
      departures: string;
      empty: string;
      exactValues: string;
      lastUpdated: string;
      lifecycle: string;
      lifecycleChartLabel: string;
      lifecyclePrivacy: string;
      lifecycleStale: string;
      loading: string;
      maker: string;
      makerProductsEmpty: string;
      makerProductsError: string;
      makerProductsPrivacy: string;
      makerProductsStale: string;
      makerProductsSuppressed: string;
      makers: string;
      makersChartLabel: string;
      generalMaterial: string;
      material: string;
      materialSpecific: string;
      materialsEmpty: string;
      materialsError: string;
      materialsPrivacy: string;
      materialsStale: string;
      materialsSuppressed: string;
      materialsSuppressedEmpty: string;
      other: string;
      partsAndAccessories: string;
      partsAndAccessoriesChartLabel: string;
      partsAndAccessoriesEmpty: string;
      partsAndAccessoriesError: string;
      partsAndAccessoriesPrivacy: string;
      partsAndAccessoriesStale: string;
      partsAndAccessoriesSuppressed: string;
      partsAndAccessoriesSuppressedEmpty: string;
      penRefillDescription: string;
      penRefillTitle: string;
      productType: string;
      product: string;
      products: string;
      productsChartLabel: string;
      range30Days: string;
      range6Months: string;
      rangeAll: string;
      rangeWeek: string;
      rangeYear: string;
      refillFormat: string;
      sliderBodyMaterial: string;
      sliderDescription: string;
      sliderPlateMaterial: string;
      sliderPrivacy: string;
      sliderSuppressed: string;
      sliderTitle: string;
      spinnerDescription: string;
      spinnerPrivacy: string;
      spinnerSuppressed: string;
      spinnerTitle: string;
      standaloneRefills: string;
      suppressed: string;
      title: string;
      unspecifiedMaterial: string;
      value: string;
      viewProducts: string;
    };
    userTrends: {
      acquisitions: string;
      collectionCount: string;
      collectionHistory: string;
      collectionHistoryChartLabel: string;
      collectionSize: string;
      communityComparison: string;
      communityPercentage: string;
      communityStale: string;
      communitySuppressed: string;
      communitySuppressedNote: string;
      communityUnavailable: string;
      comparisonDescription: string;
      description: string;
      departures: string;
      empty: string;
      exactAcquisitionDates: string;
      imputedAcquisitionDates: string;
      items: string;
      personalPercentage: string;
      privateNote: string;
      title: string;
    };
    changelog: {
      allCategories: string;
      copyFailed: string;
      copyLink: string;
      dateModified: string;
      datePublished: string;
      empty: string;
      emptyCategory: string;
      linkCopied: string;
      nextPage: string;
      pageStatus: string;
      previousPage: string;
    };
    action: {
      addCollection: string;
      addColor: string;
      addFinish: string;
      addFinishOption: string;
      addMaker: string;
      addMaterial: string;
      addProduct: string;
      addProductLink: string;
      addToCollection: string;
      archive: string;
      clearAllFilters: string;
      clearCover: string;
      clearSearch: string;
      close: string;
      confirmAdd: string;
      delete: string;
      deleteCover: string;
      deleteImage: string;
      edit: string;
      more: string;
      moreFilters: string;
      moveFinishOptionDown: string;
      moveFinishOptionUp: string;
      moveProductLinkDown: string;
      moveProductLinkUp: string;
      removeFinishOption: string;
      removeProductLink: string;
      removeSelection: string;
      save: string;
      saveFlag: string;
      search: string;
      selectCover: string;
      signIn: string;
      signOut: string;
      uploadImages: string;
      view: string;
      viewCollection: string;
      viewItem: string;
      viewProductDetails: string;
      visitProductPage: string;
      visitProductPageFor: string;
      visitProductPageNumbered: string;
    };
    admin: {
      config: {
        title: string;
        products: {
          description: string;
          noResults: string;
          partOrAccessoryLabel: string;
          searchPlaceholder: string;
          updated: string;
          updateFailed: string;
        };
        trends: {
          alwaysIncluded: string;
          description: string;
          includeLabel: string;
          included: string;
          title: string;
          updated: string;
          updateFailed: string;
        };
      };
      audit: {
        action: string;
        actor: string;
        actorId: string;
        after: string;
        before: string;
        coverage: string;
        coveredDomains: string;
        deleteAction: string;
        deleteConfirmation: string;
        deletedUser: string;
        description: string;
        exportAction: string;
        exportDescription: string;
        exportReasonPlaceholder: string;
        exportSummary: string;
        exportTitle: string;
        fromDate: string;
        metadata: string;
        noEvents: string;
        noValue: string;
        occurred: string;
        olderEvents: string;
        owner: string;
        reason: string;
        target: string;
        targetId: string;
        targetType: string;
        title: string;
        toDate: string;
      };
      featureFlags: {
        actions: string;
        adminOnlyTargeting: string;
        audience: string;
        booleanControls: string;
        description: string;
        displayName: string;
        editFlag: string;
        emailUsernameOrName: string;
        featureFlags: string;
        flag: string;
        flags: string;
        globalDefaultEnabled: string;
        newFlag: string;
        searchUsers: string;
        slugPlaceholder: string;
      };
      makers: {
        addLink: string;
        city: string;
        country: string;
        countryPlaceholder: string;
        description: string;
        editMaker: string;
        empty: string;
        imageAction: string;
        imagesEmpty: string;
        linkDuplicate: string;
        linkHostMismatch: string;
        linkKind: string;
        linkName: string;
        linkNameTooLong: string;
        links: string;
        linksHint: string;
        linksTooMany: string;
        linkUrl: string;
        linkUrlInvalid: string;
        location: string;
        locationConflict: string;
        locationHint: string;
        locationIncomplete: string;
        locationNotFound: string;
        locationUnavailable: string;
        logo: string;
        logoDark: string;
        logoDuplicate: string;
        logoHint: string;
        logoLight: string;
        moveLinkDown: string;
        moveLinkUp: string;
        openInOsm: string;
        osmCredit: string;
        phone: string;
        phoneInvalid: string;
        phoneNeedsCountry: string;
        pin: string;
        pinned: string;
        pinnedFallback: string;
        postalCode: string;
        region: string;
        removeLink: string;
        rootUrl: string;
        street: string;
        title: string;
      };
      users: {
        active: string;
        ban: string;
        banned: string;
        description: string;
        noResults: string;
        pendingBan: string;
        pendingUnban: string;
        reasonPlaceholder: string;
        title: string;
        unban: string;
        updated: string;
        updateReason: string;

        itemApproval: {
          label: string;
          help: string;
          disabledHelp: string;
          save: string;
          saved: string;
          saveFailed: string;
          conflict: string;
          unauthorized: string;
        };
      };
      hub: {
        catalogImageTrash: string;
        description: string;
        materials: string;
        sendNotification: string;
        title: string;
      };
      notifications: {
        send: {
          title: string;
          description: string;
          audienceLabel: string;
          audienceUsers: string;
          audienceEveryone: string;
          audienceEveryoneHelp: string;
          recipientSearchLabel: string;
          recipientSearchPlaceholder: string;
          recipientNoResults: string;
          recipientsSelected: string;
          removeRecipient: string;
          recipientRequired: string;
          titleLabel: string;
          titleRequired: string;
          messageLabel: string;
          messageRequired: string;
          messageTooLong: string;
          noRecall: string;
          submit: string;
          sending: string;
          confirmEveryone: {
            title: string;
            description: string;
            confirm: string;
          };
          success: string;
          failure: string;
        };
        title: string;
      };
      settings: {
        title: string;
        linear: {
          title: string;
          description: string;
          connect: string;
          connectedAs: string;
          update: string;
          remove: string;
          needsUpdate: string;
          actionFailed: string;
        };
      };
      trash: {
        title: string;
      };

      collectionReview: {
        title: string;
        description: string;
        tabs: {
          autoApproved: string;
          needsApproval: string;
          existingPending: string;
          unapproved: string;
        };
        existingPendingHelp: string;
        searchPlaceholder: string;
        typeFilter: string;
        allTypes: string;
        creatorFilter: string;
        ageFilter: string;
        oldestFirst: string;
        newestFirst: string;
        empty: string;
        emptyFiltered: string;
        loading: string;
        loadFailed: string;
        review: string;
        markReviewed: string;
        markedReviewed: string;
        markReviewedFailed: string;
        privateCollection: string;
        publicCollection: string;
        createdBy: string;
        createdAt: string;
        reviewedAt: string;
        paginationLabel: string;
        nextPage: string;
        previousPage: string;
        lookupPlaceholder: string;
        lookupUnavailable: string;
      };
      productReview: {
        title: string;
        description: string;
        empty: string;
        loading: string;
        loadFailed: string;
        searchPlaceholder: string;
      };
      productChanges: {
        title: string;
        description: string;
        empty: string;
        loading: string;
        loadFailed: string;
        searchPlaceholder: string;
      };
    };
    archive: {
      filters: string;
      noItems: string;
      searchPlaceholder: string;
      filter: {
        all: string;
        any: string;
        matchMode: string;
      };
      spec: {
        diameter: string;
        length: string;
        weight: string;
      };
      state: {
        archived: string;
      };
    };
    callout: {
      tone: {
        info: string;
        warning: string;
        danger: string;
      };
    };
    catalog: {
      aliases: {
        add: string;
        count: string;
        duplicate: string;
        help: string;
        input: string;
        instruction: string;
        optional: string;
        remove: string;
        required: string;
        tooLong: string;
      };
      addProductType: {
        "fountain-pen": string;
        ink: string;
        nib: string;
        pen: string;
        "pen-actuator": string;
        "pen-clip": string;
        "pen-mechanism": string;
        "pen-tip": string;
        "pen-top-cap": string;
        refill: string;
        slider: string;
        "slider-insert": string;
        "slider-plate": string;
        spinner: string;
        "spinner-button": string;
      };
      allProducts: string;
      approval: {
        approve: string;
        collectionItem: {
          approve: string;
          reject: string;
          title: string;

          decline: string;
          unapprove: string;
          unapproveReasonLabel: string;
          unapproveHelp: string;
        };
        ownerReasonHelp: string;
        ownerReasonLabel: string;
        reasonLabel: string;
        reasonPlaceholder: string;
        reject: string;
        reverse: string;
        status: {
          approved: string;
          pending: string;
          rejected: string;

          unapproved: string;
          awaitingApproval: string;
          approvalRequired: string;
        };
        title: string;

        approvalStatus: string;
        approvedSwitch: string;
        decline: string;
        unapprove: string;
        restore: string;
        unapproveReasonLabel: string;
        declineReasonLabel: string;
        declineReasonHelp: string;
        unapproveReasonHelp: string;
        reasonRequired: string;
        reasonTooLong: string;
        internalNoteLabel: string;
        internalNoteHelp: string;
        internalNotePlaceholder: string;
        productImpactWarning: string;
        privacyHelp: string;
        reviewTitle: string;
        selfApproveHelp: string;
        selfRestoreHelp: string;
        conflict: string;
        reviewLatest: string;
        saveFailed: string;
        updated: string;
        unauthorized: string;
        approvedProductWriteBlocked: string;
        moderationOff: string;
        approveAction: string;
        declineAction: string;
        openDecline: string;
        declineTitle: string;
        currentUser: string;
        switchOn: string;
        switchOff: string;
      };
      collectionsWithProduct: string;
      colorEffect: {
        fade: string;
        solid: string;
      };
      defaultButton: string;
      deletion: {
        action: string;
        blocked: string;
        confirmation: string;
        description: string;
        failed: string;
        title: string;
      };
      error: {
        bearingLength: string;
        colorHex: string;
        colorEffectRequired: string;
        colorEffectWithoutColors: string;
        descriptionLength: string;
        duplicate: string;
        duplicateComponent: string;
        duplicateFinishOption: string;
        duplicateProductLink: string;
        fadeColors: string;
        finishOptionRequired: string;
        finishRequired: string;
        form: string;
        positive: string;
        productFinishRequired: string;
        productMaterialRequired: string;
        required: string;
        url: string;
      };
      field: {
        bearing: string;
        button: string;
        buttonDiameter: string;
        colorEffect: string;
        colorValue: string;
        colors: string;
        description: string;
        defaultWeight: string;
        finishes: string;
        finishOptions: string;
        maker: string;
        makerProductUrl: string;
        materials: string;
        measurementUnit: string;
        name: string;
        productLink: string;
        productLinks: string;
        productType: string;
        rootUrl: string;
        slug: string;
        spinDiameter: string;
        thickness: string;
        thicknessWithButton: string;
        width: string;
      };
      filter: {
        description: string;
        fadeName: string;
        moreOptions: string;
        productTypeAll: string;
      };
      help: {
        collectionDescriptionOverride: string;
        makerProductUrl: string;
        markdownDescription: string;
        productLinks: string;
      };
      images: {
        aspectRatioGuideLink: string;
        aspectRatioWarning: string;
      };
      finishOptionCount: string;
      finishPreview: string;
      materialCount: string;
      materialOptions: {
        addOption: string;
        title: string;
        help: string;
        addComponent: string;
        material: string;
        materialLabel: string;
        grade: string;
        gradeLabel: string;
        notSpecified: string;
        chooseMaterial: string;
        noGrades: string;
        gradeHelp: string;
        missing: string;
        addToList: string;
        removeOption: string;
        removeComponent: string;
      };
      materialCombination: {
        add: string;
        addSingle: string;
        component: string;
        duplicate: string;
        edit: string;
        empty: string;
        title: string;
      };
      materialWeights: {
        field: string;
        title: string;
      };
      noProducts: string;
      notImplemented: string;
      partsAndAccessories: string;
      selectColorEffect: string;
      selectColors: string;
      selectFinishes: string;
      selectFinishOption: string;
      selectMaker: string;
      selectMaterial: string;
      selectMaterials: string;
      selectProductType: string;
      similar: {
        title: string;
        description: string;
        blockedDescription: string;
        yours: string;
        opensInNewTab: string;
        goBack: string;
        createAnyway: string;
        editPending: string;
        useProduct: string;
        useProductLabel: string;
      };

      actionsLabel: string;
      visibilityLabel: string;
      approvedCreatorNotice: string;
      createdApproved: string;
      createdPending: string;
      suggestions: {
        action: string;
        title: string;
        description: string;
        photos: string;
        privateDraft: string;
        photoPrivacyHelp: string;
        detailsLabel: string;
        detailsPlaceholder: string;
        submit: string;
        submitting: string;
        submitted: string;
        submitFailed: string;
        existingOpen: string;
        revise: string;
        saveRevision: string;
        revisionSaved: string;
        uploadFailed: string;
        uploadExpired: string;
        draftPhotoAlt: string;
        removePhoto: string;
        retentionHelp: string;
        status: {
          pending: string;
          approved: string;
          declined: string;
        };
        reviewTitle: string;
        reviewNameTitle: string;
        proposedName: string;
        renameHelp: string;
        field: string;
        original: string;
        current: string;
        proposed: string;
        noValue: string;
        proposedRemoval: string;
        proposePhotoRemoval: string;
        photoProposedForRemoval: string;
        liveChanged: string;
        submittedBy: string;
        submittedAt: string;
        reviewerReasonLabel: string;
        reviewerReasonHelp: string;
        apply: string;
        applyRename: string;
        decline: string;
        confirmApply: string;
        applied: string;
        declined: string;
        applyFailed: string;
        declineFailed: string;
        stale: string;
        fieldStale: string;
        reviewLatest: string;
        resolveConflict: string;
        resolveHelp: string;
        keepCurrent: string;
        useProposed: string;
        keepCurrentEmpty: string;
        useProposedRemoval: string;
        unchangedFieldsHelp: string;
        conflictsRequired: string;
        changedAgain: string;
        productUnavailable: string;
        referenceUnavailable: string;
        unauthorized: string;
        alreadyResolved: string;
        detailsTooLong: string;
        invalidSourceUrl: string;
        noChanges: string;
      };
    };
    slider: {
      productType: {
        slider: string;
        plate: string;
        insert: string;
        spinner: string;
        spinnerButton: string;
      };
      alias: {
        add: string;
        canonicalLabel: string;
        managementLabel: string;
        matchedContext: string;
        preferred: string;
        preferredMakerLabel: string;
      };
      capability: {
        label: string;
        bodyHosted: string;
        insertDriven: string;
        notRecorded: string;
        sliderBodyHoldsMagnets: string;
        usesInserts: string;
      };
      measurement: {
        basis: string;
        setLevel: string;
        setLevelHelp: string;
      };
      appearance: {
        label: string;
        materialRequired: string;
        optional: string;
        none: string;
        pattern: string;
        patterns: string;
        selectPattern: string;
      };
      layout: {
        label: string;
        option: string;
        help: string;
      };
      setup: {
        title: string;
        default: string;
        defaultDescription: string;
        advertisedDefault: string;
        availableOffers: string;
        offer: string;
        selectOffer: string;
        custom: string;
        fromScratch: string;
        liveCatalog: string;
        sourceNote: string;
        clickCount: string;
        clicks: string;
        notRecorded: string;
      };
      magnet: {
        advanced: string;
        clear: string;
        configuration: string;
        configurations: string;
        deletePresetConfirmation: string;
        differentSides: string;
        layoutChanged: string;
        position: string;
        preset: string;
        presets: string;
        selectPreset: string;
        vocabularyLabel: string;
        halfA: string;
        halfB: string;
        slot: string;
        slots: string;
        group: string;
        groups: string;
        size: string;
        grade: string;
        row: string;
        column: string;
        insertionPosition: string;
        state: {
          occupied: string;
          empty: string;
          unknown: string;
        };
      };
      relationship: {
        addInsert: string;
        plates: string;
        inserts: string;
        includedInsert: string;
        includedPlates: string;
        addPlates: string;
        includedComponents: string;
        included: string;
        installed: string;
        availableInsertOffers: string;
        inclusionHelp: string;
      };
      component: {
        plateSet: string;
        insertSet: string;
        spare: string;
        installedPlate: string;
        installedInsert: string;
        noPlate: string;
        noInsert: string;
        createIncluded: string;
        linkExisting: string;
        install: string;
        uninstall: string;
        replace: string;
        detach: string;
        moveAssembly: string;
        moveAssemblySummary: string;
        uninstallBeforeTransfer: string;
        deleteSliderKeepsComponents: string;
        deleteComponentDetaches: string;
      };
      search: {
        label: string;
        placeholder: string;
        matchedAliasContext: string;
        matchedTypeContext: string;
        ownerMatchContext: string;
        noResults: string;
      };
      filter: {
        description: string;
        pattern: string;
        plate: string;
        spinnerButton: string;
        any: string;
        all: string;
        resultsAnnouncement: string;
      };
      privacy: {
        inherited: string;
        inheritedDescription: string;
        inheritedHelp: string;
        savedPreference: string;
        staffForcedPrivate: string;
        blockingComponent: string;
      };
      moderation: {
        blockedTitle: string;
        publicBlocked: string;
        installBlocked: string;
        unavailableComponent: string;
      };
      validation: {
        capabilityRequired: string;
        bodyHostedInsert: string;
        insertMaterial: string;
        alreadyInstalled: string;
        differentOwner: string;
        unapproved: string;
        exactProduct: string;
        onePlate: string;
        oneInsert: string;
        clickOption: string;
        completeConfiguration: string;
        unknownSlot: string;
        incompleteSlot: string;
        overlappingGroup: string;
        positiveDimension: string;
        crossConfiguration: string;
        advertisedDefault: string;
      };
      confirmation: {
        createIncluded: string;
        linkIncluded: string;
        install: string;
        uninstall: string;
        replace: string;
        moveAssembly: string;
        deleteStandalone: string;
        deleteInstalledComponent: string;
        deleteSlider: string;
      };
      empty: {
        noOffers: string;
        noSearchResults: string;
        noFilterResults: string;
      };
    };
    collections: {
      itemsHeading: string;
      itemDetails: {
        title: string;
        materialsAndFinish: string;
      };
      productPicker: {
        change: string;
        keep: string;
        selected: string;
        resetConfirmation: string;
        noResults: string;
      };
      add: {
        title: string;
      };
      cover: {
        clearConfirmation: string;
        current: string;
        deleteConfirmation: string;
        history: string;
      };
      directory: {
        avatar: string;
        itemCount: string;
        matchingItemCount: string;
      };
      deletion: {
        deleteConfirmation: string;
        deleteChoice: string;
        destination: string;
        itemAction: string;
        itemConfirmation: string;
        itemDescription: string;
        moveAction: string;
        moveChoice: string;
        moveConfirmation: string;
        moveSummary: string;
        noDestination: string;
        open: string;

        action: string;
        title: string;
        collectionReasonLabel: string;
        itemReasonLabel: string;
        reasonRequired: string;
        descriptionZero: string;
        descriptionOne: string;
        descriptionMany: string;
        confirmationZero: string;
        confirmationOne: string;
        confirmationMany: string;
        submitZero: string;
        submitOne: string;
        submitMany: string;
        staleTitle: string;
        staleZero: string;
        staleOne: string;
        staleMany: string;
        staleItem: string;
        confirmationRequired: string;
        unauthorized: string;
        failed: string;
        itemFailed: string;
        deleted: string;
        itemDeleted: string;
      };
      duplicateWarning: string;
      edit: {
        noFields: string;
        title: string;
      };
      empty: string;
      emptyCollections: string;
      productSelector: string;
      error: {
        chooseCollection: string;
        syncIncomplete: string;
        upload: string;
      };
      gallery: {
        deleteConfirmation: string;
        imagesHelp: string;
        nextPage: string;
        owner: string;
        pageStatus: string;
        previousPage: string;
        title: string;
      };
      lifecycle: {
        acquisitionDate: string;
        acquisitionDateUnknown: string;
        currentlyOwned: string;
        departureDate: string;
        entryReason: string;
        error: {
          date: string;
          departure: string;
          order: string;
        };
        exitReason: string;
        imputed: string;
        newPeriod: string;
        reason: {
          entry: {
            gift: string;
            made: string;
            other: string;
            purchase: string;
            trade: string;
            unknown: string;
          };
          exit: {
            disposed: string;
            gift: string;
            lost: string;
            other: string;
            sale: string;
            trade: string;
          };
        };
        recordedEnd: string;
        recordedStart: string;
        title: string;
      };
      field: {
        collection: string;
        cover: string;
        description: string;
        displayName: string;
        name: string;
        serialNumber: string;
        summary: string;
      };
      finishChoice: {
        custom: string;
        product: string;
      };
      placeholder: {
        description: string;
        name: string;
        summary: string;
      };
      select: {
        addNew: string;
        placeholder: string;
      };
      serial: {
        hasSerialNumber: string;
      };
      visibility: {
        privateCallout: string;
      };

      moderation: {
        actionsLabel: string;
        itemActionsLabel: string;
        title: string;
        approve: string;
        decline: string;
        unapprove: string;
        unapproveReasonLabel: string;
        unapproveHelp: string;
        restoreHelp: string;
        ownerCollectionUnapproved: string;
        ownerItemUnapproved: string;
        ownerItemPending: string;
        ownerCollectionApproved: string;
        ownerItemApproved: string;
        ownerReason: string;
        ownerReasonValue: string;
        moveBlocked: string;
        installBlocked: string;
        collectionHiddenWarning: string;
        collectionApproved: string;
        itemApproved: string;
        collectionDeclined: string;
        itemDeclined: string;
        collectionUnapproved: string;
        itemUnapproved: string;
        approvalRestored: string;
        rollout: {
          title: string;
          switchLabel: string;
          help: string;
          statusOn: string;
          statusOff: string;
          turnedOn: string;
          turnedOff: string;
          conflict: string;
          saveFailed: string;
          unauthorized: string;
        };
      };
    };
    pens: {
      admin: {
        action: {
          "clear-refill-outline": string;
          "compatibility-assertion": string;
          "compatibility-assertion-remove": string;
          "compatibility-group": string;
          "compatibility-membership": string;
          "compatibility-membership-remove": string;
          "offering-identifier": string;
          "refill-ink-color": string;
          "refill-offering": string;
          "refill-offering-tip-style": string;
          "refill-tip-style": string;
        };
        actionLabel: string;
        aliases: string;
        and: string;
        clearOutlineHelp: string;
        compatibilityGroup: string;
        compatibilityMembership: string;
        compatibilityRelationship: string;
        currentTipStyle: string;
        heading: string;
        identifier: string;
        identifierKind: {
          makerCode: string;
          sku: string;
        };
        identifierKindLabel: string;
        inkColor: string;
        mechanism: string;
        name: string;
        newTipStyle: string;
        noOutline: string;
        offering: string;
        offeringOption: string;
        refillModel: string;
        registeredGroup: string;
        requiredTip: string;
        slug: string;
        target: string;
        targetType: {
          group: string;
          refill: string;
        };
        targetTypeLabel: string;
        tipSize: string;
        tipStyle: string;
        tipStyleCollision: string;
        tipStyleStale: string;
        tipStyleUnchanged: string;
      };
      collection: {
        installedParts: string;
        noInstalledParts: string;
        noRefill: string;
        noRefillOffering: string;
        notSupported: string;
        unlistedConfirmation: string;
        refill: string;
        refillOffering: string;
      };
      installedActuation: {
        selector: string;
        help: string;
        none: string;
        recorded: string;
        warning: string;
        confirmation: string;
        confirmationRequired: string;
        invalid: string;
        summary: string;
      };
      actuation: {
        mechanisms: string;
        parts: string;
        help: string;
        roleInUse: string;
        invalid: string;
        operates: string;
        operatedBy: string;
      };
      partRoles: {
        heading: string;
        help: string;
        primary: string;
        samePart: string;
        inUse: string;
      };
      interchangeableParts: {
        yes: string;
        no: string;
        heading: string;
        help: string;
        customization: string;
        confirmationTitle: string;
        confirmation: string;
        continue: string;
      };
      compatibleParts: {
        heading: string;
      };
      field: {
        aliases: string;
        compatibleRefills: string;
        refillModel: string;
      };
      productType: {
        actuator: string;
        clip: string;
        mechanism: string;
        pen: string;
        refill: string;
        tip: string;
        topCap: string;
      };
      refill: {
        barrelMaterial: {
          metal: string;
          plastic: string;
        };
        compare: string;
        compatiblePens: string;
        error: {
          decimal: string;
          diameterMax: string;
          lengthMax: string;
          sourceRequired: string;
          tipLengthTooLong: string;
          valueRequired: string;
        };
        facts: {
          barrelDiameter: string;
          barrelMaterial: string;
          compatibilityGroups: string;
          constructionNote: string;
          fromPhoto: string;
          fromPhotoHelp: string;
          heading: string;
          inkType: string;
          length: string;
          measurementHelp: string;
          notSet: string;
          outlineWarning: string;
          pressurizedNote: string;
          tipDiameter: string;
          tipDiameterSource: string;
          tipLength: string;
          tipLengthSource: string;
        };
        inkType: {
          ballpoint: string;
          gel: string;
          "hybrid-ballpoint": string;
          "pressurized-ballpoint": string;
          rollerball: string;
        };
        noCompatiblePens: string;
        offerings: string;
        requiresTip: string;
        valueSource: {
          photo: string;
          spec: string;
        };
      };
    };
    serviceHistory: {
      title: string;
      ownerOnly: string;
      empty: string;
      add: string;
      servicedOn: string;
      description: string;
      descriptionHelp: string;
      servicedBy: string;
      byline: string;
      deleteConfirm: string;
      added: string;
      updated: string;
      deleted: string;
    };
    currency: {
      aud: string;
      cad: string;
      chf: string;
      eur: string;
      gbp: string;
      jpy: string;
      nzd: string;
      usd: string;
    };
    error: {
      expectedJsonRequestBody: string;
      invalidCurrencyCode: string;
      invalidDimensionUnit: string;
      invalidLocale: string;
      invalidLogClientKey: string;
      invalidMeasurementSystem: string;
      invalidTheme: string;
      invalidWeightUnit: string;
      missingSetting: string;
      settingsSaveFailed: string;
      userSettingsObject: string;
    };
    erasure: {
      self: {
        title: string;
        description: string;
        open: string;
        dialogTitle: string;
        dialogIntro: string;
        deletedData: string;
        productsRemain: string;
        retention: string;
        publicCopies: string;
        confirm: string;
        submit: string;
        failure: string;
      };
      status: {
        title: string;
        processing: string;
        processingDescription: string;
        needsSupport: string;
        needsSupportDescription: string;
        completed: string;
        completedDescription: string;
        requestId: string;
        support: string;
      };
      admin: {
        navigation: string;
        title: string;
        description: string;
        emailLabel: string;
        emailPlaceholder: string;
        findTarget: string;
        findingTarget: string;
        targetNotFound: string;
        targetLabel: string;
        verificationMethodLabel: string;
        authenticatedRequest: string;
        verifiedEmail: string;
        referenceLabel: string;
        referenceDescription: string;
        start: string;
        starting: string;
        requestTitle: string;
        statusLabel: string;
        errorLabel: string;
        retry: string;
        retrying: string;
        failure: string;
      };
      productNotice: string;
    };
    feedback: {
      title: string;
      board: {
        empty: string;
        error: string;
        loading: string;
        searchLabel: string;
        searchPlaceholder: string;
      };
      details: {
        open: string;
        title: string;
      };
      duplicates: {
        description: string;
        submitAnyway: string;
        title: string;
        upvote: string;
      };
      new: {
        title: string;
        description: string;
        titleLabel: string;
        titleHelp: string;
        descriptionHelp: string;
        categoryLabel: string;
        categoryPlaceholder: string;
        submit: string;
        submitting: string;
        success: string;
        failure: string;
        limit: string;
      };
      myRequests: {
        title: string;
        empty: string;
        error: string;
        loading: string;
        nextPage: string;
        noResults: string;
        previousPage: string;
        searchLabel: string;
        searchPlaceholder: string;
      };
      admin: {
        navigation: {
          allActive: string;
          active: string;
          archive: string;
          requests: string;
        };
        plan: {
          action: string;
          title: string;
          typeLabel: string;
          issue: string;
          project: string;
          assignIssue: string;
          leadProject: string;
          labels: string;
          submit: string;
          loading: string;
          success: string;
          failure: string;
          connectionRequired: string;
          settingsLink: string;
        };
        sync: {
          action: string;
          connectionRequired: string;
          failure: string;
          success: string;
        };
        table: {
          actions: string;
          category: string;
          status: string;
          submitted: string;
          submitter: string;
          title: string;
          updated: string;
          votes: string;
        };
        sort: {
          ascending: string;
          descending: string;
          remove: string;
        };
        requests: {
          title: string;
          empty: string;
          error: string;
          loading: string;
          approve: string;
          saveAndApprove: string;
          deny: string;
          categoryRequired: string;
          approved: string;
          denied: string;
          detailsOpen: string;
          detailsTitle: string;
          merge: string;
          mergeTargetLabel: string;
          mergeTargetPlaceholder: string;
          merged: string;
          planRecoveryRequired: string;
          updated: string;
          actionFailed: string;
          previousPage: string;
          nextPage: string;
        };
        active: {
          empty: string;
          error: string;
          loading: string;
          nextPage: string;
          previousPage: string;
          searchLabel: string;
          searchPlaceholder: string;
          title: string;
        };
        archive: {
          allStatuses: string;
          empty: string;
          error: string;
          loading: string;
          nextPage: string;
          noResults: string;
          previousPage: string;
          searchLabel: string;
          searchPlaceholder: string;
          statusLabel: string;
          title: string;
        };
      };
      status: {
        canceled: string;
        completed: string;
        denied: string;
        inProgress: string;
        merged: string;
        pending: string;
        planned: string;
        requested: string;
      };
      vote: {
        add: string;
        failure: string;
        permanent: string;
        remove: string;
      };
      category: {
        productType: string;
        feature: string;
        improvement: string;
        bug: string;
        unset: string;
      };
      metadata: {
        submittedOn: string;
        submittedBy: string;
        votes: string;
      };
      notification: {
        completed: string;
        description: string;
        empty: string;
        submitted: string;
        title: string;
      };
    };
    footer: {
      discordNewTab: string;
      tagline: string;
      xNewTab: string;
    };
    help: {
      comingSoon: string;
      contact: string;
      dateModified: string;
      datePublished: string;
      developmentCallout: string;
      topics: string;
    };
    markdownEditor: {
      mode: {
        visual: string;
        source: string;
      };
      toolbar: {
        heading1: string;
        heading2: string;
        heading3: string;
        bold: string;
        italic: string;
        strikethrough: string;
        link: string;
        unorderedList: string;
        orderedList: string;
        table: string;
        horizontalRule: string;
        blockquote: string;
      };
      link: {
        text: string;
        url: string;
        insert: string;
        update: string;
        remove: string;
        invalidUrl: string;
      };
      status: {
        loading: string;
        fallback: string;
      };
      count: {
        characters: {
          normal: string;
          warning: string;
          limitReached: string;
          overLimit: string;
        };
        words: {
          normal: string;
          warning: string;
          limitReached: string;
          overLimit: string;
        };
      };
    };
    materials: {
      specific: {
        title: string;
        add: string;
        edit: string;
        name: string;
        empty: string;
        select: string;
        optional: string;
        general: string;
        help: string;
        noProducts: string;
        noCollectionItems: string;
        noImages: string;
      };
      slug: {
        help: string;
        update: string;
        preview: string;
        confirmation: string;
        affected: string;
      };
      admin: {
        addTitle: string;
        created: string;
        description: string;
        editTitle: string;
        empty: string;
        saved: string;
        slugHelp: string;
        title: string;
      };
      count: {
        collectionItems: string;
        products: string;
      };
      detail: {
        collectionItems: string;
        collectionItemsPagination: string;
        noCollectionItems: string;
        noProducts: string;
        products: string;
        productsPagination: string;
      };
      directory: {
        description: string;
        empty: string;
        other: string;
        popular: string;
        tableOfContents: string;
        title: string;
      };
      image: {
        alt: string;
        scope: string;
        generalScope: string;
        specificScope: string;
        move: string;
        moveConfirmation: string;
        moved: string;
        archiveConfirmation: string;
        empty: string;
        placeholder: string;
        restore: string;
        restoreConfirmation: string;
        uploadFailed: string;
        uploadHelp: string;
      };
      validation: {
        duplicateImage: string;
        invalidSpecific: string;
        duplicateSpecific: string;
        duplicateAssignment: string;
        parentNameConflict: string;
        slugCollision: string;
        duplicateAtDestination: string;
        immutableParent: string;
      };
    };
    makers: {
      collectionItems: string;
      collectionItemsPagination: string;
      collectionItemCount: string;
      contactAndLinks: string;
      detailDescription: string;
      directoryDescription: string;
      empty: string;
      imageAlt: string;
      imageCount: string;
      linkKind: {
        bluesky: string;
        discord: string;
        etsy: string;
        facebook: string;
        instagram: string;
        kickstarter: string;
        linkedin: string;
        other: string;
        patreon: string;
        pinterest: string;
        reddit: string;
        threads: string;
        tiktok: string;
        website: string;
        x: string;
        youtube: string;
      };
      location: string;
      logoAlt: string;
      map: {
        attribution: string;
        clickToZoom: string;
        controlsLabel: string;
        description: string;
        emptyFilters: string;
        emptySearch: string;
        group: string;
        groupLabel: string;
        hint: string;
        list: string;
        moreNames: string;
        noneYet: string;
        osmLink: string;
        pinLabel: string;
        regionLabel: string;
        searchAll: string;
        showAll: string;
        shown: string;
        skipToList: string;
        tapAgain: string;
        title: string;
        typesLabel: string;
        zoomIn: string;
        zoomOut: string;
      };
      noCollectionItems: string;
      noProducts: string;
      other: string;
      phone: string;
      popular: string;
      products: string;
      productsPagination: string;
      productCount: string;
      productMakerAttribution: string;
      tableOfContents: string;
      viewMap: string;
      viewOnMap: string;
      visitWebsite: string;
    };
    navigation: {
      account: string;
      accountMenu: string;
      admin: string;
      apiKeys: string;
      betaFeatures: string;
      changelog: string;
      collections: string;
      contact: string;
      help: string;
      home: string;
      language: string;
      logOut: string;
      materials: string;
      makers: string;
      notifications: string;
      privacy: string;
      products: string;
      resources: string;
      selectLanguage: string;
      termsOfService: string;
      user: string;
    };
    notifications: {
      title: string;
      description: string;
      bellLabel: string;
      empty: string;
      error: string;
      loading: string;
      sentAt: string;
      unread: string;
      pagination: {
        label: string;
        nextPage: string;
        previousPage: string;
        pageStatus: string;
      };
      toast: {
        one: string;
        many: string;
      };
      approval: {
        product: {
          approved: {
            title: string;
            message: string;

            messageWithoutReason: string;
          };
          rejected: {
            title: string;
            message: string;
          };
          pending: {
            title: string;
            message: string;
          };

          declined: {
            title: string;
            message: string;
            messageWithReason: string;
          };
          unapproved: {
            title: string;
            message: string;
          };
          restored: {
            title: string;
            message: string;
          };
        };
        collectionItem: {
          approved: {
            title: string;
            message: string;

            messageWithoutReason: string;
          };
          rejected: {
            title: string;
            message: string;
          };
          pending: {
            title: string;
            message: string;
          };

          declined: {
            title: string;
            message: string;
            messageWithReason: string;
          };
          unapproved: {
            title: string;
            message: string;
          };
          restored: {
            title: string;
            message: string;
          };
        };

        collection: {
          approved: {
            title: string;
            message: string;
          };
          declined: {
            title: string;
            message: string;
            messageWithReason: string;
          };
          unapproved: {
            title: string;
            message: string;
          };
          restored: {
            title: string;
            message: string;
          };
        };
      };
      feedback: {
        approved: {
          title: string;
          message: string;
        };
        denied: {
          title: string;
          message: string;
        };
        merged: {
          title: string;
          message: string;
        };
        completed: {
          title: string;
          message: string;
        };
      };
      ink: {
        flushReminder: {
          title: string;
          message: string;
        };
      };

      productSuggestion: {
        approved: {
          title: string;
          message: string;
        };
        declined: {
          title: string;
          message: string;
          messageWithReason: string;
        };
      };
    };
    locale: {
      enUS: string;
      esMX: string;
    };
    page: {
      apiKeys: {
        note: string;
        help: string;
      };
      betaFeatures: {
        empty: string;
      };
      collections: {
        empty: string;
      };
      error: {
        copied: string;
        copyDetails: string;
        copyFailed: string;
        description: string;
        retry: string;
        retrying: string;
        returnHome: string;
        technicalDetails: string;
        title: string;
      };
      notFound: {
        description: string;
        returnHome: string;
        returnToArchive: string;
        title: string;
        unavailable: string;
      };
      resources: {
        stub: string;
      };
    };
    profiles: {
      privateUser: string;
    };
    refillCompare: {
      title: string;
      description: string;
      empty: string;
      disclaimer: string;
      picker: {
        heading: string;
        slot: string;
        placeholder: string;
        noResults: string;
      };
      overlay: {
        heading: string;
        align: string;
        alignTip: string;
        alignBack: string;
        view: string;
        viewWhole: string;
        viewTip: string;
        legend: string;
        ruler: string;
        caption: string;
      };
      legendState: {
        traced: string;
        schematic: string;
        notEnough: string;
        hidden: string;
      };
      summary: {
        alignedTip: string;
        alignedBack: string;
        viewWhole: string;
        viewTip: string;
        refill: string;
        allHidden: string;
      };
      table: {
        caption: string;
        fact: string;
        photo: string;
        photoAlt: string;
        noPhoto: string;
        model: string;
        tipSizes: string;
        tipStyles: string;
        note: string;
        unknown: string;
        difference: string;
        differenceHelp: string;
      };
      notice: {
        unavailable: string;
        referenceChanged: string;
        removed: string;
        interchangeable: string;
        interchangeablePair: string;
        lengthDiffers: string;
        barrelDiameterDiffers: string;
        tipDiameterDiffers: string;
      };
      diagram: {
        heading: string;
        description: string;
      };
    };
    resources: {
      action: {
        accept: string;
        add: string;
        closeImage: string;
        collapseVersion: string;
        collapseVersionHistory: string;
        delete: string;
        details: string;
        download: string;
        edit: string;
        expandVersion: string;
        expandVersionHistory: string;
        markPrivate: string;
        nextImage: string;
        permanentlyDelete: string;
        previousImage: string;
        removeFile: string;
        restore: string;
        retry: string;
        saveChanges: string;
        upload: string;
        uploadNewVersion: string;
      };
      add: {
        title: string;
      };
      category: {
        all: string;
        create: string;
        filterLabel: string;
        label: string;
        noResults: string;
        remove: string;
        search: string;
        select: string;
        selectedCount: string;
      };
      detail: {
        categories: string;
        currentVersion: string;
        downloadCount: string;
        fileSize: string;
        fileTypeFallback: string;
        filename: string;
        imageAlt: string;
        noImage: string;
        noPreview: string;
        notFound: string;
        openImage: string;
        previewAlt: string;
        sharedBy: string;
        totalDownloadCount: string;
        updatedOn: string;
        uploadedBy: string;
        uploadedOn: string;
        version: string;
        versionHistory: string;
        versionUploadedOn: string;
      };
      directory: {
        description: string;
        empty: string;
        emptyFiltered: string;
        filters: string;
        invalidFilter: string;
        loading: string;
        searchPlaceholder: string;
        title: string;
      };
      error: {
        archiveDownloadFallback: string;
        deleteUnauthorized: string;
        downloadAccess: string;
        downloadUnavailable: string;
        editFailed: string;
        loadDetail: string;
        loadDirectory: string;
        loadManagement: string;
        permanentDeleteUnauthorized: string;
        previewAccess: string;
        previewUnavailable: string;
        resourceNotFound: string;
        restoreUnauthorized: string;
        saveFailed: string;
      };
      management: {
        description: string;
        editDescription: string;
        editResources: string;
        editTitle: string;
        empty: string;
        metadataOnly: string;
        title: string;
      };
      moderation: {
        confirmationDescription: string;
        confirmationTitle: string;
        failure: string;
        privateBadge: string;
        privateReason: string;
        privateSince: string;
        reasonLabel: string;
        reasonPlaceholder: string;
        reasonRequired: string;
        success: string;
      };
      notification: {
        acceptFailed: string;
        accepted: string;
        categories: string;
        categoryCreated: string;
        categoryName: string;
        createdAt: string;
        description: string;
        empty: string;
        read: string;
        resourceCreated: string;
        resourceName: string;
        title: string;
        unread: string;
        uploader: string;
      };
      trash: {
        adminEmpty: string;
        adminTitle: string;
        deletedBy: string;
        deletedOn: string;
        deletionRoleAdmin: string;
        deletionRoleOwner: string;
        description: string;
        ownerEmpty: string;
        ownerTitle: string;
        permanentConfirmationDescription: string;
        permanentConfirmationTitle: string;
        permanentFailure: string;
        permanentSuccess: string;
        restoreConfirmationDescription: string;
        restoreConfirmationTitle: string;
        restoreFailure: string;
        restoreSuccess: string;
        softDeleteConfirmationDescription: string;
        softDeleteConfirmationTitle: string;
        softDeleteFailure: string;
        softDeleteSuccess: string;
      };
      upload: {
        browseFiles: string;
        description: string;
        descriptionLabel: string;
        descriptionPlaceholder: string;
        expired: string;
        fileFailure: string;
        fileHelp: string;
        fileTypes: string;
        filesLabel: string;
        finalizationFailure: string;
        finalizing: string;
        imagesHelp: string;
        imagesLabel: string;
        imageTypes: string;
        nameLabel: string;
        namePlaceholder: string;
        newVersionTitle: string;
        previewHelp: string;
        previewLabel: string;
        previewTypes: string;
        progress: string;
        retryFile: string;
        sessionFailure: string;
        success: string;
        title: string;
        versionSuccess: string;
      };
      validation: {
        duplicateFilename: string;
        fileTooLarge: string;
        imageInvalidType: string;
        imageTooLarge: string;
        invalidFileType: string;
        previewInvalidType: string;
        previewTooLarge: string;
        requiredCategory: string;
        requiredDescription: string;
        requiredFile: string;
        requiredImage: string;
        requiredName: string;
        sessionTooLarge: string;
        tooManyFiles: string;
        tooManyImages: string;
        unsafeFilename: string;
      };
      visibility: {
        adminPrivateTooltip: string;
        private: string;
        public: string;
      };
    };
    settings: {
      about: string;
      aboutDescription: string;
      currency: string;
      dark: string;
      dimensionUnits: string;
      dimensions: string;
      displayCurrency: string;
      displayPreferences: string;
      displayPreferencesMachinedPens: string;
      grams: string;
      imperial: string;
      inches: string;
      inkFlushReminderDays: string;
      inkFlushReminderDescription: string;
      inkFlushReminderLabel: string;
      inkFlushReminderOff: string;
      language: string;
      light: string;
      measurementSystem: string;
      measurementSystemLabel: string;
      metric: string;
      millimeters: string;
      profileVisibilityDescription: string;
      profileVisibilityLabel: string;
      publicCurrentlyInkedDescription: string;
      publicCurrentlyInkedLabel: string;
      publicTrendsDescription: string;
      publicTrendsLabel: string;
      publicTrendsProfileRequirement: string;
      settings: string;
      system: string;
      theme: string;
      weight: string;
      weightUnits: string;
      ounces: string;
    };
    sidebar: {
      adminMenu: string;
      close: string;
      description: string;
      profile: string;
      sidebar: string;
      toggle: string;
    };
    status: {
      disabled: string;
      enabled: string;
      failedToLoad: string;
    };
    storage: {
      sizeMiB: string;
    };
    upload: {
      alreadyUploading: string;
      finalizationFailure: string;
      imageTooManyPixels: string;
      imageUnreadable: string;
      rateLimited: string;
      saveFailed: string;
      signedOut: string;
    };
  };
  clerk: {
    apiKeys: {
      action__add: string;
      action__search: string;
      copySecret: {
        formButtonPrimary__copyAndClose: string;
        formHint: string;
        formTitle: string;
      };
      createdAndExpirationStatus__expiresOn: string;
      createdAndExpirationStatus__never: string;
      detailsTitle__emptyRow: string;
      formButtonPrimary__add: string;
      formFieldCaption__expiration__expiresOn: string;
      formFieldCaption__expiration__never: string;
      formFieldOption__expiration__180d: string;
      formFieldOption__expiration__1d: string;
      formFieldOption__expiration__1y: string;
      formFieldOption__expiration__30d: string;
      formFieldOption__expiration__60d: string;
      formFieldOption__expiration__7d: string;
      formFieldOption__expiration__90d: string;
      formFieldOption__expiration__never: string;
      formHint: string;
      formTitle: string;
      lastUsed__days: string;
      lastUsed__hours: string;
      lastUsed__minutes: string;
      lastUsed__months: string;
      lastUsed__seconds: string;
      lastUsed__years: string;
      menuAction__revoke: string;
      revokeConfirmation: {
        confirmationText: string;
        formButtonPrimary__revoke: string;
        formHint: string;
        formTitle: string;
        inputLabel: string;
      };
      tableHeader__actions: string;
      tableHeader__lastUsed: string;
      tableHeader__name: string;
    };
    userProfile: {
      apiKeysPage: {
        title: string;
      };
    };
  };
}>;

export type TranslationKey = DotPaths<CompleteLocalizationResource>;

export type Translations = Readonly<Record<TranslationKey, string>>;

export type LocalizationResource = DeepPartial<CompleteLocalizationResource>;
