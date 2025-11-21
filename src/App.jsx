import "./App.css";
import logo from "./assets/logo_tesla.svg";
import icon1 from "./assets/icon1.svg";
import icon2 from "./assets/icon2.svg";
import icon3 from "./assets/icon3.svg";
import homepage from "./assets/homepage.jpeg";

function App() {
    return (
        <>
            <div className="bg-[#ffffff] w-full h-20 flex justify-between items-center shadow-gray-500 shadow-2xs ">
                <img
                    src={logo}
                    alt="Logo"
                    className="w-32 h-16 cursor-pointer ml-8"
                />

                <ul className="flex gap-3 text-sm font-medium">
                    <li className="cursor-pointer hover:bg-[#f4f4f4] rounded-md px-3 py-2">
                        Vehículos
                    </li>
                    <li className="cursor-pointer hover:bg-[#f4f4f4] rounded-md px-3 py-2">
                        Energía
                    </li>
                    <li className="cursor-pointer hover:bg-[#f4f4f4] rounded-md px-3 py-2">
                        Carga
                    </li>
                    <li className="cursor-pointer hover:bg-[#f4f4f4] rounded-md px-3 py-2">
                        Descubrir
                    </li>
                    <li className="cursor-pointer hover:bg-[#f4f4f4] rounded-md px-3 py-2">
                        Tienda
                    </li>
                </ul>

                <ul className="flex gap-4 mr-8">
                    <li className="cursor-pointer rounded-md p-1 hover:bg-[#f4f4f4]">
                        <img className="w-6 h-6" src={icon1} alt="Help Icon" />
                    </li>
                    <li className="cursor-pointer rounded-md p-1 hover:bg-[#f4f4f4]">
                        <img className="w-6 h-6" src={icon2} alt="Globe Icon" />
                    </li>
                    <li className="cursor-pointer rounded-md p-1 hover:bg-[#f4f4f4]">
                        <img
                            className="w-6 h-6"
                            src={icon3}
                            alt="Person Icon"
                        />
                    </li>
                </ul>
            </div>

            <div className="w-full h-[50%] relative">
                <img src={homepage} alt="Homepage" />
                <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center pt-20">
                    {" "}
                    {/* contenido encima */}
                    <h1 className="text-6xl text-white z-50">Model 3</h1>
                    <div className="mt-3 items-center justify-center flex flex-col">
                        <p className="text-white text-xl">
                            $75k MXN bono para órdenes de inventario
                        </p>
                        <p className="text-white">Debes Recibirlo Pronto</p>
                    </div>
                    <div className="flex gap-4 mt-4">
                        <button className="cursor-pointer bg-[#3e6ae1] text-white px-9 py-2 rounded-md">
                            Ver inventario
                        </button>
                        <button className="cursor-pointer bg-white text-black px-9 py-2 rounded-md">
                            Más información
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
