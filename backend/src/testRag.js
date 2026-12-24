import pool from "./config/db.js";

import { retrieveContext }
    from "./services/rag.service.js";


const test = async () => {

    const result = await retrieveContext(

        "688bde1a-be01-4462-85ba-aa00fa855e74",

        "What are the weaknesses of Nike?"
    );

    console.log("Retrieved Context:");

    console.log(result.context);

    console.log("\nSources:");

    console.log(result.sources);
};

test()
    .catch(console.error)
    .finally(() => pool.end());