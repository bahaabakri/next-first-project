export default async function BlogPage({ params }: { params: Promise<{ slug: string[] }> }) {
    const slugs = (await params).slug;

    return (
        <div>
            <h1>Blog Slug: {slugs.join('-')}</h1>
        </div>
    );
}