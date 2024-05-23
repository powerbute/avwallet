import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import moment from "moment";
import { FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function Clicker({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any, selectedCard: any, setSelectedCard: any, myMoney: any, setMyMoney: any, selectedTransaction: any, setSelectedTransaction: any, setPrev: any } }) {

  async function update(userID: any) {
    const { data, error } = await app.supabase
      .from('users')
      .select()
      .eq('id', userID)
      .single()
    app.setUserData(data);
    const { data: a1 } = await app.supabase
      .from('users')
      .select()
      .eq('deactive', false)
      .order("coins", { ascending: false })
    app.setLoaded(true);
    //setCoins(data?.coins)
  }
  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  return (
    <>
      <section className='px-4 mt-4 flex flex-col gap-4 h-full'>
        <div className="flex items-center pb-8 pt-6 flex-col gap-2 w-full select-none">
          <div className="text-dark3 font-bold text-xl">Баланс</div>
          {app.myMoney == null ?
            <div className="text-5xl flex items-end font-bold gap-1"><div className="w-10 h-full bg-dark4 animate-pulse rounded-2xl"></div><span className="text-4xl text-dark3">грошъ</span></div>
            :
            <div className="text-5xl flex items-end font-bold gap-1"><div>{numberWithSpaces(Math.floor(app.myMoney))}<span className="text-4xl">,{app.myMoney?.toFixed(2)?.toString().split('.')[1]}</span></div><span className="text-4xl text-dark3">грошъ</span></div>
          }
        </div>
        <div className="grid grid-cols-2 w-full gap-2 select-none">
          <div onClick={() => app.setSubPage(3)} className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer flex flex-col justify-center w-full">
            <div className="flex justify-center"><FaArrowUp size={24} /></div>
            <div className="text-center md:text-lg">Отправить</div>
          </div>
          <div onClick={() => {
            app.setSubPage(6);
          }} className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer flex flex-col justify-center w-full">
            <div className="flex justify-center"><FaPlus size={24} /></div>
            <div className="text-center md:text-lg">Пополнить</div>
          </div>
          <div onClick={() => app.setSubPage(4)} className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer hidden flex-col justify-center w-full">
            <div className="flex justify-center"><FaExchangeAlt size={24} /></div>
            <div className="text-center md:text-lg">Обменять</div>
          </div>
          <div className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer hidden flex-col justify-center w-full">
            <div className="flex justify-center"><FaShop size={24} /></div>
            <div className="text-center md:text-lg">Биржа</div>
          </div>
        </div>
        <CardsList app={{ supabase: app.supabase, userData: app.userData, setUserData: app.setUserData, authData: app.authData, selectedCard: app.selectedCard, setSelectedCard: app.setSelectedCard, subPage: app.subPage, setSubPage: app.setSubPage, myMoney: app.myMoney, setMyMoney: app.setMyMoney }} />
        <TransactionsList app={{ supabase: app.supabase, userData: app.userData, setUserData: app.setUserData, authData: app.authData, selectedTransaction: app.selectedTransaction, setSelectedTransaction: app.setSelectedTransaction, setSubPage: app.setSubPage, setPrev: app.setPrev }} />
        <div className="hidden flex-col gap-2 pb-8">
          <div className="font-semibold text-lg">История транзакций</div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-red-500"></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Ligor4ik</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg">-10,37</div>
              <div className="text-dark3">Отправлено</div>
            </div>
          </div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-red-500"></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Ligor4ik</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg text-green-500">+10,37</div>
              <div className="text-green-500">Получено</div>
            </div>
          </div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-dark3"></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Контора говновозов</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg">-10,37</div>
              <div className="text-dark3">Отправлено</div>
            </div>
          </div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-dark3"></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Казна</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg">-10,37</div>
              <div className="text-dark3">Отправлено</div>
            </div>
          </div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-blue-400 flex justify-center items-center"><FaArrowDown size={24} /></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Покупка: Биржа</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg">-10,37</div>
              <div className="text-dark3">Отправлено</div>
            </div>
          </div>
          <div className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-12 h-12 rounded-md bg-gray-300 flex justify-center items-center"><FaArrowUp size={24} /></div>
              <div className="flex justify-between flex-col">
                <div className="font-semibold text-lg">Продажа: Биржа</div>
                <div className="text-dark3">10 января 2021 в 10:37</div>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end font-semibold">
              <div className="text-lg">+10,37</div>
              <div className="text-dark3">Отправлено</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}