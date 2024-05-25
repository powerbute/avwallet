'use client'

import { FaAndroid, FaTelegram } from "react-icons/fa6";

export default function Page() {
  return (
    <main className='bg-dark h-screen'>
      <section className='z-[3] relative bg-dark flex flex-col min-w-screen h-full py-48 mx-auto text-white xl:w-[1280px]'>
        <div className="text-center text-6xl font-bold">Скачать Avinesia Wallet</div>
        <div className="flex gap-4 items-center h-full justify-center">
          <div className="flex justify-between items-center gap-4 p-8 bg-cyan-600 rounded-2xl flex-col h-1/2">
            <div className="flex justify-center items-center h-full"><FaAndroid size={100} /></div>
            <div className="bg-white hover:bg-gray-200 text-black select-none cursor-pointer p-4 rounded-2xl font-bold flex justify-center" onClick={() => {
              window.open("https://wallet.gooseland.cc/avwallet.apk")
            }}>Скачать для Android</div>
          </div>
          <div className="flex justify-between items-center gap-4 p-8 bg-blue-500 rounded-2xl flex-col h-1/2">
            <div className="flex justify-center items-center h-full"><FaTelegram size={100} /></div>
            <div className="bg-white hover:bg-gray-200 text-black select-none cursor-pointer p-4 rounded-2xl font-bold flex justify-center" onClick={() => {
              window.open("https://t.me/avinesiawalletbot")
            }}>Открыть в Telegram</div>
          </div>
        </div>
      </section>
    </main>
  )
}