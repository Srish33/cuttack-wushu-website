import type { Dojo } from '../types/content';

export function filterDojos(dojos: readonly Dojo[], search: string, location: string): Dojo[] {
  const query = search.trim().toLocaleLowerCase();
  return dojos.filter((dojo) => {
    const matchesText =
      !query || `${dojo.name} ${dojo.location} ${dojo.address}`.toLocaleLowerCase().includes(query);
    const matchesLocation = location === 'all' || dojo.location === location;
    return matchesText && matchesLocation;
  });
}
