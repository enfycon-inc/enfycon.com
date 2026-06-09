
import GET_POSTS_QUERY from "@/libs/blogQueries";
import { siteConfig } from "@/config/siteConfig";
import { normalizeWordPressPostNode } from "@/libs/wpBlogs";

export async function POST(req) {
    try {
        const { after, category } = await req.json();
        const endpoint = siteConfig.blogApiUrl + "/graphql";

        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            },
            body: JSON.stringify({
                query: GET_POSTS_QUERY,
                variables: {
                    first: 15,
                    after: after || null,
                    categoryName: category || null,
                },
            }),
        });

        const json = await response.json();

        if (json.errors) {
            console.error(json.errors);
            return Response.json({ error: "Failed to fetch posts" }, { status: 500 });
        }

        const normalizedData = {
            ...json.data,
            posts: json.data?.posts
                ? {
                    ...json.data.posts,
                    edges: json.data.posts.edges?.map((edge) => ({
                        ...edge,
                        node: normalizeWordPressPostNode(edge.node),
                    })) || [],
                }
                : json.data?.posts,
        };

        return Response.json(normalizedData);
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
