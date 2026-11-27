// labelTypes.ts
export interface ClientLabels {
  
  ReservationSettingsPage: {
    reservationSettingTitle: string;
    reservedStatus: string;
    excludeEquipmentStatus: string;
    excludeAssetsUnderBelowConditions: string;
    excludeEquipmentTypeWhileReservation: string;
    showBillingForConsumables: string;
  };

  ReservationSettingsCase : {
  reservedStatus: string;
  excludeAssetConditions: string[];
  excludeEquipmentStatus: string[];
  excludeEquipmentStatusUpdate: string[];
  excludeEquipmentType: string[];
}
  RequisitionPage: {
    requestType: string;
    priority: string;
  };
  AddEquipmentPage: {
    equipmentTitle: string;
    equipmentName: string;
    equipmentType: string;
    reservedStatus: string;
    excludeEquipmentStatus: string;
    excludeAssetsUnderBelowConditions: string;
    excludeEquipmentTypeWhileReservation: string;
    showBillingForConsumables: string;
    billingERPEmailToSection: string;
    emailDropdown: string;
    billingDataConfiguration: string;
    numberOfDays: string;
    billingDays: string;
    billingERPMail : string;
  };

  LostFoundEquipment: {
    modalTitle: string;
    assetLabel: string;
    remarksLabel: string;
    assetStatusLabel: string;
    missingOption: string;
    stolenOption: string;
    additionalCCLabel: string;

  }

 EquipmentType : {
  modalTitle: string;
  categoryName: string;
  categoryCode: string;
  parentCategory: string;
  categoryNameforLanguage: string;
  language: string;
  endOfLife: string;
  depreciationPercent: string;
  scrapValue: string;
  scrapValueType: string;
  endOfLifeType: string;
  financialInfoSection: string;
  categoryInfoSection: string;
  cascadeToggle: string;
  inventoryToggle: string;
  linkedAssetToggle: string;
};

ManageUser: {
  pageHeading : string;
  createModelTittle: string;
  fullName: string;
  emailAddress: string;
  contactNumber: string;
  reportingManagerDropdown: string;
  roleDropdown: string;
  defaultLocationDropdown: string;
  costCenterDropdown: string;
  singleSignOnUserName: string;
  languageDropdown: string;
  defualtScreenDropdown: string;
  locationDropdown: string;
  trackUserLocationToggelButton: string;
  timeZoneDropdwon: string;
  currencyDropdown: string;
  
}






  LeftMenu: {
    assetManagement: string;
    equipmentBooking: string;
    bookingSettings: string;
    newBooking: string;
    bookings: string;
    addEquipment: string;
    equipmentList: string;
    reportsMenu: string;
    movementHistory: string;
    requisition: string;
    pendingRequestFulfilment: string;
    requisitionManagement: string;
    purchaseOrder: string;
    lostFoundEquipment: string;
    systemLogs: string;
    emailLogs: string;
    administration: string;
    applicationSettings: string;
    equipmentType: string;
    reservationSettingsCase: string;
    equipmentTypeConfigurationTable  :  string ; 
    NLR : string,
    NLRDetail : string;
    Department: string;
    ticketMenu: string;
    recurringTicket:string;
  };
  // Add more pages and their labels here as needed

  // Add more pages here as needed
}

export type LabelsFile = {
  [client: string]: ClientLabels;
};
