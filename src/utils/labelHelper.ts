// labelHelper.ts
import labels from '../../test-data/labels.json';

type LabelsFile = typeof labels;
type ClientName = keyof LabelsFile;
type PageName<C extends ClientName> = Extract<keyof LabelsFile[C], string>;

export function getLabels<P extends PageName<ClientName>>(pageName: P): LabelsFile[ClientName][P] {
  const client = (process.env.CLIENT || 'clientA') as ClientName;

  if (!labels[client]) {
    throw new Error(`Unknown client: ${String(client)}`);
  }

  const pageLabels = labels[client][pageName];
  if (!pageLabels) {
    throw new Error(`No labels defined for page: ${String(pageName)} under client: ${String(client)}`);
  }

  console.log(`Active client: ${String(client)}, Page: ${String(pageName)}`);
  return pageLabels;
}

