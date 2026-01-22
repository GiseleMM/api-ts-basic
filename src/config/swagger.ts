import swaggerJsDoc from "swagger-jsdoc";
const options:swaggerJsDoc.Options={
    definition:{
        openapi:"3.0.0",
        info:{
            title:"Simple blog api",
            version:"1.0.0",
            description:" crud api for users and blogs"
        },
        servers:[{url:`http://localhost:${process.env.API_PORT|| 8888}`}],
        components:{
            securitySchemes:{
                bearerAuth:{
                    type:"http",
                    scheme:"bearer",
                    bearerFormat:"JWT",
                }
            }
        },
        security:[{bearerAuth:[]}],
        
    },
    apis:["./src/routes/*.ts"],


};
export const swaggerSpec=swaggerJsDoc(options);
export default swaggerSpec;