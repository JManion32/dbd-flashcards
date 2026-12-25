import { byName } from '@/utils/listConfigs/shared';
import type { ListConfig } from '@/types/listConfig';

// Owners (items) are only names until there's owner data
function ownerListConfig(noun: ListConfig<string>['noun']): ListConfig<string> {
    return {
        noun,
        search: (name) => [name],
        order: byName((name) => name),
    };
}

export const itemListConfig = ownerListConfig(['item', 'items']);
