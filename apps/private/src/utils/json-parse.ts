
export function parseInStringJson(data: any): any {
  const parsed = {}; 
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
      console.log('Parsing')
      parsed[key] = JSON.parse(value);
      continue;
    }
    console.log('Skip')
    parsed[key] = value;
  } 
  return parsed;
}
