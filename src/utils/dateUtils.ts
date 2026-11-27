/**
 * Utility functions related to date handling for tests
 */

/**
 * Returns date in format expected by input[type="date"] → yyyy-mm-dd
 * @param offsetDays Number of days from today (0 = today)
 */
export function getDateWithOffset(offsetDays: number = 0): string {
  const date = new Date();

  // Add offset days
  date.setDate(date.getDate() + offsetDays);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}




// /**
//  * Returns date in format expected by input[type="date"] → yyyy-mm-dd
//  * @param offsetDays Number of days from today (0 = today)
//  */
// export function getDateSlashWithOffset(offsetDays: number = 0): string {
//   const date = new Date();

//   // Add offset days
//   date.setDate(date.getDate() + offsetDays);

//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const day = String(date.getDate()).padStart(2, '0');

//   // Return in UI format: dd/MM/yyyy
//   return `${day}/${month}/${year}`;
// }


// 
export function getDateSlashWithOffset(offset: number): string {
  const date = new Date();

  date.setHours(0, 0, 0, 0); // avoid timezone issues
  date.setDate(date.getDate() + offset);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}


// getDateWithOffset(0);  // today
// getDateWithOffset(1);  // tomorrow
// getDateWithOffset(2);  // day after tomorrow
// getDateWithOffset(-1); // yesterday


