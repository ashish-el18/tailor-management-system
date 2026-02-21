
export const ITEM_CATEGORIES = {
  Gents: [
    { name: 'Shirt', fields: ['Collar', 'Chest', 'Waist', 'Sleeve Length', 'Shoulder', 'Shirt Length', 'Cuff'] },
    { name: 'Trouser', fields: ['Waist', 'Seat', 'Thigh', 'Length', 'Inseam', 'Bottom/Opening'] },
    { name: 'Kurta', fields: ['Shoulder', 'Chest', 'Waist', 'Hip', 'Length', 'Sleeve Length', 'Neck'] },
    { name: 'Suit/Blazer', fields: ['Shoulder', 'Chest', 'Waist', 'Length', 'Sleeve Length', 'Back Width'] }
  ],
  Ladies: [
    { name: 'Blouse', fields: ['Bust', 'Under Bust', 'Waist', 'Shoulder', 'Arm Hole', 'Sleeve Length', 'Front Neck Depth', 'Back Neck Depth', 'Blouse Length'] },
    { name: 'Chudidhar/Top', fields: ['Bust', 'Waist', 'Hip', 'Shoulder', 'Arm Hole', 'Sleeve Length', 'Top Length'] },
    { name: 'Skirt/Bottom', fields: ['Waist', 'Hip', 'Length', 'Bottom Opening'] },
    { name: 'Saree Fall/ZigZag', fields: [] }
  ]
};

export const STATUS_COLORS: Record<string, string> = {
  Received: 'bg-blue-100 text-blue-700',
  Cutting: 'bg-yellow-100 text-yellow-700',
  Stitching: 'bg-orange-100 text-orange-700',
  Finishing: 'bg-purple-100 text-purple-700',
  Ready: 'bg-green-100 text-green-700',
  Delivered: 'bg-slate-100 text-slate-700',
};
