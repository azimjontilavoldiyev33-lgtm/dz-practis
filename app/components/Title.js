
const nom = () => {
alert("Ma'lumot saqlandi")
}

export default function Title({name, yosh, shahar, haqida, tugma}) {

  return (
    <div className='bg-pink-500 w-full max-w-[400px] h-[200px] border-1 rounded-2xl text-center'>
      <h1 className='text-blue-950 font-bold text-2xl '>{name}</h1>
      <p> Yoshi:
        {yosh}
      </p>
      <p> Shahar:{shahar}</p>

      <p className='text-red-700'>{haqida}</p>
      <button onClick={nom} className="w-[80px] h-[30px] border-1 rounded-2xl bg-green-700 mt-[50px]">{tugma}</button>
    </div>
  )
}
