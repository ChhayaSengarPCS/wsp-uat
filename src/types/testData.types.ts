export interface OrganizationData {
  name: string;
}

export interface ValidUser {
  username: string;
  password: string;
  user: string;
  usernamewithemail: string;
  emailCC: string;
}

export interface ReservationSettings {
  reservedStatus: string;
  excludeAssetConditions: string[];
  excludeEquipmentStatus: string[];
  excludeEquipmentStatusUpdate: string[];
  excludeEquipmentType: string[];
  showBillingForConsumables: boolean;
  billingData: {
    location: string[];
    numberOfDays: string;
    billingEmails: string[];
    billingERPMailLocation: string[];
    billingERPMailLocationSecond: string[];
    ticketlocation: string[];
  };
}

export interface ReservationSettingsCase {
  reservedStatus: string;
  excludeAssetConditions: string[];
  excludeEquipmentStatus: string[];
  excludeEquipmentStatusUpdate: string[];
  excludeEquipmentType: string[];
  equipmentType: string;
  location: string;
  homeLocation: string;
  status: string;
  revenueGroup: string;
  notChargeable: string;
  bookingEquipmentType: string[];
  bookingLocation: string[];
  currentLocation: string;

}



export interface Requisition {
  location: string[],
  equipmentType: string[],
   nlrListDropdown : string;
    nlr : string;
  newrequest: {
    requiredDateOffset: number,
    requiredUntilOffset: number,
    equipmentType: string,
    quantity: string,
    task: string
  },
  modalwindow: {
    project: string
  }
}

export interface RequisitionWithoutAutoFulfillment {
  location: string[],
  equipmentType: string[],
  reqlocation: string;
  reqequipmentType: string;
   nlrListDropdown : string;
    nlr : string;
  newrequest: {
    requiredDateOffset: number,
    requiredUntilOffset: number,
    equipmentType: string,
    quantity: string,
    task: string
    requeststatus: string
  },
  modalwindow: {
    project: string
  },
  selectmodalwindow: {
    searchproject: string
  }
}

export interface Equipment {
  equipmentType: string;
  equipmentTypeForCheckout : string;
  location: string;
  cuurentLocation: string;
  homeLocation: string;
  status: string;
  revenueGroup: string;
  notChargeable: string;
  partiallyChargeable: string;
  fullyChargeable: string;
  NLRListScope: string;
  NLR: string;
  lostFindNLR : string;
  ticketLocation: string;
  ticketNlR : string;
}

export interface LostFoundAsset {
  assetId: number;
  assetName: string;
  remarks: string;
  assetStatusMissing: 'Missing' | 'Stolen';
  assetStatusFound : string;
  assetStatusDiscarded:string;
  lostFoundGridAdditionalCC: string;
  additionalCC: string[];
}

export interface DiscardAsset {
  assetWiseRemark: string;
  remarks: string;
  status: string;
}

export interface Email {
  lostEmailSubject: string;
  lostEmailTo: string;
  lostEmailCC: string;
  foundEmailSubject: string;
  foundEmailTo: string;
  foundEmailCC: string;
  discardAssetEmailSubject: string;
}





export interface Billing {


  location: string[];
  equipmentType: string[];
  newrequest: {
    requiredDateOffset: number,
    requiredUntilOffset: number,
    equipmentType: string,
    quantity: string,
    task: string
  },
  modalwindow: {
    project: string
  }
}

export interface Booking {
  equipmentHomeLocation: string;
  equipmentCurrentLocation: string;
  addequipmentType: string;

  location: string[],
  equipmentType: string[],
  bookingEquipmentType: string[],
  modalwindow: {
    project: string,
    task: string
  }
   multipleEquipmentType: string[],
}
export interface Assetdisplayinbooking {
  equipmentHomeLocation: string;
  equipmentCurrentLocation: string;
  addequipmentType: string;
  nlrListDropdown: string;
  nlrAssetDisplayCase : string;

  location: string[];
  equipmentType: string[];

}




export interface UpdateProjectBillingReport {
  secondprojectnameSearch: string,
  secondprojectname: string,
  secondtask: string
}

export interface IndirectBilling {
  firstprojectnamesearch: string,
  firstprojectname: string,
  firsttask: string
}




export interface PurchaseOrder {
  vendor: string;
  requestNumber: string;
  poCreatedBy: string;
  purchaseOrderNumber: string;
  purchaseOrderDate: string;
  paymentTerms: string;
  poCreatedDate: string;
  deliveryDate: string;
  poStatus: string;
  deliveryLocation: string;

  // Extra PO Fields
  poModified: string | null;
  poDiscount: number;
  pendingApproval: string;
  status: string;
  poValue: number | null;

  // Line Item Details
  lineItemType: string;
  assetItemName: string;
  quantity: number;
  unit: string | null;
  description: string;
  rate: number;
  amount: number;
  discount: number;
  tax: number;
  taxAmount: number;
  total: number;
  receivable: string;
  vendorQuotation: string | null;
  movable: string;

  // Terms & Conditions
  applicable: string;

  // Additional Details
  additionalEmailRecipients: string | null;
  uploadPDF: string | null;

  sendEmailToVendor: string;
  bulkUploadPOLineItems: string;
  saveAsDraft: string;
  poDataForBulkUpload: string;
  termsConditions: string;
}


export interface ManageUser {
  reportingManager: string;
  viewReportingManager: string;
  updateReportingManager: string;
  role: string;
  defaultLocation: string;
  costCentre: string;
  language: string;
  defualtScreen: string;
  addLocation: string;
  timeZone: string;
  currency: string;
  updateLocation: string
  defaultView: string
  gridLocation: string;
  resetPasswordEmailSubject: string;
}

export interface Location {
  "primaryLocationhead": string;
  "country": string
  "region": string
  "subRegion": string
  "city": string
  "postCode": string
  "alternateLocationHead": string
  "costCenter": string
  "users": string
  "locationName": string;
  "language": string;
  "geoLocationRange": string;
  "customView": string;
  "updatePrimaryLocationhead": string;
  "updateAlternateLocationHead": string;
  "updateUsers": string;
}

export interface EquipmentType {
 
  categoryName: string;
  categoryCode: string;
  parentCategory: string;
  categoryNameforLanguage: string;
  language: string;
  endOfLife: string;
  endOfLifeType: string;
  depreciationPercent: string;
  scrapValue: string;
  scrapValueType: string;
  cascadeToggle: string;
  inventoryToggle: string;
  linkedAssetToggle: string;
  createdBy: string;
  viewEndOfLife : string;
  viewScrapValueType : string;
  viewDepreciationPercent : string;

};


export interface CategoryWiseRecurringTicket {
  issueType: string;
  equipmentType: string;
  equipmentLocation: string;
  ticketGroup: string;
  assignedTo: string;
  priority: string;
  serverity: string;
  occurs: string;
  ticketScheduleBased: string;
  ticketBeforeDropdown: string;
  createNextTicketOn: string;
  startAfterDays: string;
  activityDurationDays: string;
  defaultView: string;
  manageTicketStatus: string;
  occursOneTime: string,
  equipmentTypeOneTime: string,
  equipmentLocationOneTime: string
  CreateNextTicketOnCompletion:string;
   NLRListScope : string;
    NLR : string;
}
 
export interface RecurringTicket {
  ticketType: string;
  equipmentType: string;
  equipmentLocation: string;
  ticketGroup: string;
  assignedTo : string;
  priority: string;
  serverity: string;
  occurs: string;
  createTicketBeforeDropdown: string;
  createNextTicketOn: string;
  activityDurationDays: string;
  defaultView: string;
  manageTicketStatus : string;

}

export interface ManageTicket {
  priority: string;
  reportedBy: string;
  assignedTo: string;
  severity: string;
  notifyReportedBy: string;
  equipmentType: string;
  overDueStatus: string;
  expectedTat: string;
  slaBreachedLevel: string;
  activityDurationDays: string;
  totalDurationInDays: string;
  defectIssueEvidence: string;
  totalTat: string;
  comments: string;
  isClosed: string;
  activityCompletionDateTime: string;
  remarks: string;
  ticketCloseAttachments: string;
  equipmentLocation: string;
  status: string;
  ticketType: string;
  ticketGroup: string;
  manageTicketEquipmentType  : string[];
  ticketNLR : string;
}

export interface Department  {
      inDirectProject : string;
      inDirectTask : string;
  }


/**
 * Root Test Data Interface
 */
export interface TestData {
  organization: OrganizationData;
  validUser: ValidUser;
  reservationSettings: ReservationSettings;
  requisition: Requisition;
  requisitionWithoutAutoFulfillment: RequisitionWithoutAutoFulfillment;
  equipment: Equipment;
  billing: Billing;
  booking: Booking;
  updateprojectbillingreport: UpdateProjectBillingReport;
  indirectBilling: IndirectBilling;
  purchaseOrder: PurchaseOrder;
  lostFoundAsset: LostFoundAsset;
  discardAsset: DiscardAsset;
  email: Email;
  reservationSettingsCase: ReservationSettingsCase;
  assetdisplayinbooking: Assetdisplayinbooking;
  manageUser: ManageUser;
  location: Location;
  equipmentType: EquipmentType;
  categoryWiseRecurringTicket : CategoryWiseRecurringTicket;
  recurringTicket : RecurringTicket;
  manageTicket : ManageTicket;
  department : Department;

}
