export const replaceUnderscoreWithSpace = (str: string) => {
  return str.replace(/_/g, ' ');
}

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const replaceSpaceWithDash = (str: string, isLower : boolean) => {
    if(isLower) {
        return str.replace(/\s+/g, '-').trim().toLowerCase();
    }
    return str.replace(/\s+/g, '-').trim();
}