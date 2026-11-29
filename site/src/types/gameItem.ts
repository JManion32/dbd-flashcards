export type DescriptionBlock =
    | {
          type: 'text';
          content: string;
      }
    | {
          type: 'list';
          items: string[];
      };

export interface GameItem {
    name: string;
    id: string;
    side: 'Killer' | 'Survivor' | 'All';
    type: 'Perk' | 'Add-On' | 'Item' | 'Offering';
    rarity?: string;
    owner: string;
    description: DescriptionBlock[];
    quote: string;
    lastUpdated: string;
    version: string;
}
