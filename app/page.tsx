"use client";
import Title from "./components/Title";
import Contact from "./components/Contact";
import Contact2 from "./components/Contact2";


export default function Page() {
  return (
    <div className="flex gap-6 sm:gap-8 md:gap-10 flex-col items-center w-full px-4 sm:px-6 md:px-8 py-8">
      <h1 className="font-bold text-2xl sm:text-3xl text-center">
        O'quvchilar Ro'yhati
      </h1>
      
      <Title name="Ali" yosh="17" shahar="Toshkent" haqida="Under 18"  tugma="Select"/>
       <Contact name="Vali" yosh="22" shahar="Samarqand" tugma="Select"/>
      <Contact2 name="Hasan" yosh="15 " shahar="Buxoro" haqida="Under 18" tugma="Select" />
    </div>
  );
}