
interface Deal{
  category:HomeCategory;
  discount:number;
}

export interface HomeData {
  _id: number; 
  deals: Deal[]; 
  dealCategories:HomeCategory[];
}
  
  export interface HomeCategory {
    _id?:number;
    categoryId: string;
    section?: string;
    name?: string;
    image: string;
    parentCategoryId?: string;
  }
  