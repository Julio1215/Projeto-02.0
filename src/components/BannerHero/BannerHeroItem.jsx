import { Link } from "react-router-dom"
export default function BannerHeroItem({ item }) {
    return (

        <div className="w-full h-96 bg-[url(imagens/banner2.gif)] bg-cover flex flex-col justify-center items-center pb-10">
            <div><h1 className="text-6xl font-bold text-red-500 mt-10">
                {item.title}
            </h1>
            </div>
            <div>
                <h4 className="text-lg text-shadow-lg text-white mt-2 mb-5">
                    {item.description}
                </h4>
            </div>



            <div>
                <Link to={item.buttonUrl}
        className="bg-pink-600 px-5 py-2 rounded-xl hover:bg-pink-800 hover:cursor-pointer transition duration-300 mt-10">
                    {item.buttonText}
                </Link>
            </div>
        </div>
    )
}
