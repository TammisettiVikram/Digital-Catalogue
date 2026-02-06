const categories = [
    {
        name: "Inverters",
        desc: "Single & three-phase power backup for residential and industrial use.",
        image: "/images/inverters.jpg"
    },
    {
        name: "UPS Systems",
        desc: "Uninterrupted power solutions for IT, healthcare and manufacturing.",
        image: "/images/ups.jpg"
    },
    {
        name: "Batteries",
        desc: "High-cycle batteries designed for long backup duration.",
        image: "/images/batteries.jpg"
    },
    {
        name: "Solar Panels",
        desc: "Efficient solar modules for rooftop and commercial installations.",
        image: "/images/solar-panels.jpg"
    },
    {
        name: "Energy Storage",
        desc: "Scalable energy storage systems for hybrid and off-grid setups.",
        image: "/images/energy-storage.jpg"
    },
    {
        name: "Accessories",
        desc: "Cables, racks and supporting components for power systems.",
        image: "/images/accessories.jpg"
    }
];

export default function CategoryGrid() {
    return (
        <section id="products" className="py-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-2xl font-bold mb-8">Product Categories</h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {categories.map(cat => (
                        <div
                            key={cat.name}
                            className="border rounded-lg p-6 cursor-pointer
                            transition-all duration-200
                            hover:shadow-lg hover:-translate-y-1
                            active:scale-[0.98]"
                        >
                            <div className="h-32 rounded mb-4 overflow-hidden">
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="font-semibold">{cat.name}</h3>
                            <p className="text-sm text-gray-600 mt-2">{cat.desc}</p>
                            <button className="mt-4 text-emerald-600 font-medium text-sm">
                                View Category →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
