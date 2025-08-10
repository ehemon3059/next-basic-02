export const metadata = {
    title: {
        absolute: "Blog page",
    },
   
};


export default async function Blog(){

    await new Promise((resolve) =>{
        setTimeout(()=>{
            resolve("intentional delay");
        }, 2000);
    })


    return (
        <div>
            <div className=" text-center m-3">

            <h1 className="mt-5 text-4xl">Blog Page</h1>
            <p className="mt-5 mb-5 text-2xl">Welcome to the blog section. Here you will find various articles and posts.</p>
            </div>
            
        </div>
    )
}