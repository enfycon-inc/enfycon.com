export default async function TestPage({ params }) {
    const { id } = await params;
    return <div>Test ID: {id}</div>;
}
