import { generateEmbedding }
    from "./services/embedding.service.js";

const test = async () => {

    const embedding = await generateEmbedding(
        "Nike is a global sportswear company."
    );

    console.log("Dimensions:", embedding.length);

    console.log(
        "First 5 values:",
        embedding.slice(0, 5)
    );
};

test().catch(console.error);