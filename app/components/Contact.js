
const nom = () => {
alert("Ma'lumot saqlandi")
}

export default function Contact({name, yosh, shahar, tugma}) {
  return (
    <div className="bg-green-400 w-full max-w-[400px] h-[200px] border-1 rounded-2xl text-center">
      <h1 className="text-blue-950 font-bold text-2xl">{name}</h1>
      <p>yoshi:{yosh}</p>
      <p>shahar:{shahar}</p>
      <button onClick={nom} className="w-[80px] h-[30px] border-1 rounded-2xl bg-pink-700 mt-[80px]">{tugma}</button>
    </div>
  )
}