export function formatDateTime(dt: Date) {
    let dtFormatted: string = dt.toISOString();
    dtFormatted = dtFormatted.split('.')[0].replaceAll(/-/g, '.').replace('T', ' ');

    return dtFormatted;
}
