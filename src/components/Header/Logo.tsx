import logo from "@app/assets/logo2.png";

export default function Logo() {
  return (
    <div
      className="flex-center cursor-pointer transition-all duration-300 ease-in hover:scale-125"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <img
        src={logo}
        alt="Kushal Jain logo"
        className="h-[55px] w-[55px] object-contain"
      />
    </div>
  );
}
