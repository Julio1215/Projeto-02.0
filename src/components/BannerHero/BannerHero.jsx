import BannerHeroItem from "./BannerHeroItem"

export default function BannerHero() {

    const item = {
        title: "Treine perna AGORA",
        description: "Lorem ipsum dolor sit amet",
        buttonText: "Saiba Mais",
        buttonUrl: "/quem-somos"
    }

    return (
        <section
            className="w-full h-96 bg-[url(imagens/banner2.gif)] bg-cover flex flex-col justify-center items-center pb-10">
            <BannerHeroItem item={item} />
            

        </section>
    )
}
