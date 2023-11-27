export function convertObjAttributes(obj: Record<string, any>) {
    let snakeCaseObject: Record<string, any> = {
    };
    for (const key   in obj) {
        if (key === 'ID') {
            snakeCaseObject['id'] = obj[key];
            continue;
        }
        if (obj.hasOwnProperty(key)) {
            const snakeCaseKey = key.replace(/[A-Z]/g, (match) => `_${match.toLowerCase()}`);
            const formattedKey = snakeCaseKey.startsWith('_') ? snakeCaseKey.slice(1) : snakeCaseKey;

            if (obj[key] instanceof Array) {
                snakeCaseObject[formattedKey] = obj[key].map((i: object) => convertObjAttributes(i));
            } else if (obj[key] instanceof Object) {
                snakeCaseObject[formattedKey] = convertObjAttributes(obj[key]);
            } else {
                snakeCaseObject[formattedKey] = obj[key];
            }
        }
    }

    return snakeCaseObject;
}

export function formatDateTime(dt: Date) {
    let dtFormatted: string = dt.toLocaleString();
    dtFormatted = dtFormatted.split('.')[0].replaceAll(/-/g, '.').replace('T', ' ');

    return dtFormatted;
}