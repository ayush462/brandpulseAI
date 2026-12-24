import pool from "./config/db.js";

import { storeKnowledge }
    from "./services/knowledge.service.js";

const test = async () => {

    const result = await storeKnowledge(

        "688bde1a-be01-4462-85ba-aa00fa855e74",

        "research",

        {
            overview: "Nike is a global sportswear company.",

            competitors: ["Adidas", "Puma"],

            strengths: [
                "Strong brand recognition",
                "Global distribution"
            ],

            weaknesses: [
                "Premium pricing",
                "High manufacturing costs"
            ]
        },

        {
            source: "manual_test"
        }
    );

    console.log("Saved documents:", result);
};

test()
    .catch(console.error)
    .finally(() => pool.end());