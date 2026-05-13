import { CollectionConfig } from "payload";


export const Categories:CollectionConfig={
    slug:'categories',
    admin:{
        useAsTitle:'name'
    },
    fields:[
        {
            type:'text',
            name:'name',
            required:true,
        }
        ,
        {
            name:"parent",
            type:'relationship',
            relationTo:'categories',
            hasMany:false,
            
        },
        {
            name:"thumbnail",
            type:'upload',
            relationTo:'media',
            hasMany:false,
        }
    ]
}