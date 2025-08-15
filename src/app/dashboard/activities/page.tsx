export default async function ActivitiesPage({searchParams}: {  searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) {
    const {page, perPage} = (await searchParams)
    return <div>
            <div>Activities Page</div>
            {page && <div>Number {page}</div>}
            {perPage && <div>Elements in page {perPage}</div>}
        </div>;
}