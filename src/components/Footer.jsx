import { assets, footerLinks } from "../assets/assets";

const Footer = () => {

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-24 bg-primary/10">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
                <div>
                    <img className="w-34 md:w-32" src={assets.logo_dewi} alt="logo_dewi" />
                    <p className="max-w-[410px] mt-6">Dewi Catering berawal dari komitmen untuk menyediakan hidangan berkualitas dengan cita rasa yang autentik dan layanan yang profesional. Dewi Catering terus mengembangkan variasi menu dan meningkatkan sistem pelayanan, termasuk pemesanan berbasis digital. Dengan fokus pada kepuasan pelanggan dan penggunaan bahan-bahan segar, Dewi Catering telah dipercaya dalam berbagai acara.</p>
                </div>
                <div className="w-full md:w-[45%]">
                    <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">
                        Our Location
                    </h3>
                    <div className="rounded-lg overflow-hidden shadow-md">
                        <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.005577225535!2d106.92827057402761!3d-6.393280962529585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6994bea504c447%3A0x6b908935e55e46e8!2sJl.%20EagleWood%203%20No.21%2C%20Cikeas%20Udik%2C%20Kec.%20Gn.%20Putri%2C%20Kabupaten%20Bogor%2C%20Jawa%20Barat%2016966!5e0!3m2!1sid!2sid!4v1756846614485!5m2!1sid!2sid"
                        width="100%"
                        height="250"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>

                <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
                    {footerLinks.map((section, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section.title}</h3>
                            <ul className="text-sm space-y-1">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a href={link.url} className="hover:underline transition">{link.text}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
                Copyright {new Date().getFullYear()} © DewiCatering.dev All Right Reserved.
            </p>
        </div>
    );
};

export default Footer