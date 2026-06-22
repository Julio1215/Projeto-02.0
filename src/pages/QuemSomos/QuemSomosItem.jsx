

export default function QuemSomosItem() {
    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2">
                    <img src="https://picsum.photos/1920/1080" className="rounded-lg shadow-lg w-full object-cover" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    <h2 className="text-3xl font-bold mb-2">Quem Somos</h2>
                    <p className="text-gray-300">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos eius molestiae recusandae
                        accusamus nesciunt totam minima rem perspiciatis impedit quod, quibusdam dicta ea enim
                        voluptatum sed. Illo voluptatem autem consectetur.
                    </p>

                    <div className="grid grid-cols-3 gap-4 text-center mt-5">
                        <div className="p-3 bg-gray-950 rounded-lg flex flex-col justify-center">
                            {[1, 2, 3].map({_, index } => (
                                <p key={index} className="mb-2">
                                    {item.description}
                                </p>
                            ))}
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}
