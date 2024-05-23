'use client';
import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import TransactionsCardList from "@/app/TransactionsCard";
import NextImage from "@/components/NextImage";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar, FaArrowLeft, FaCircleExclamation, FaArrowRight } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function TransactionInfo({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any, selectedTransaction: any, setSelectedTransaction: any, prev: any, setPrev: any } }) {
  const [card, setCard] = useState<any>([]);
  const [who, setWho] = useState<any>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      update();
      setLoaded(true);
    }
  });

  async function update() {
    const { data, error } = await app.supabase
      .from('users')
      .select()
      .eq('id', app.authData?.id)
      .single()
    app.setUserData(data);
    const { data: cardD, error: cardDErr } = await app.supabase
      .from('cards')
      .select()
      .contains('access', [app.authData?.passid])
    if (app.selectedTransaction?.who != null) {
      const { data: a1, error: a2 } = await app.supabase
        .from('users')
        .select()
        .eq('passid', app.selectedTransaction?.who)
        .single()
      setWho(a1);
    }
    setCard(cardD);
    app.setLoaded(true);
    //setCoins(data?.coins)
  }

  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function getColor(text: any) {
    if (text == "blue") {
      return "linear-gradient(to bottom right, #3b82f6 50%, #2563eb 50%)"
    }
    if (text == "black") {
      return "linear-gradient(to bottom right, #000 50%, #0f172a 50%)"
    }
    if (text == "red") {
      return "linear-gradient(to bottom right, #ef4444 50%, #dc2626 50%)"
    }
    if (text == "orange") {
      return "linear-gradient(to bottom right, #f97316 50%, #ea580c 50%)"
    }
    if (text == "amber") {
      return "linear-gradient(to bottom right, #f59e0b 50%, #d97706 50%)"
    }
    if (text == "yellow") {
      return "linear-gradient(to bottom right, #eab308 50%, #ca8a04 50%)"
    }
    if (text == "lime") {
      return "linear-gradient(to bottom right, #84cc16 50%, #65a30d 50%)"
    }
    if (text == "green") {
      return "linear-gradient(to bottom right, #22c55e 50%, #16a34a 50%)"
    }
    if (text == "emerald") {
      return "linear-gradient(to bottom right, #10b981 50%, #059669 50%)"
    }
    if (text == "teal") {
      return "linear-gradient(to bottom right, #14b8a6 50%, #0d9488 50%)"
    }
    if (text == "cyan") {
      return "linear-gradient(to bottom right, #06b6d4 50%, #0891b2 50%)"
    }
    if (text == "sky") {
      return "linear-gradient(to bottom right, #0ea5e9 50%, #0284c7 50%)"
    }
    if (text == "indigo") {
      return "linear-gradient(to bottom right, #6366f1 50%, #4f46e5 50%)"
    }
    if (text == "violet") {
      return "linear-gradient(to bottom right, #8b5cf6 50%, #7c3aed 50%)"
    }
    if (text == "purple") {
      return "linear-gradient(to bottom right, #a855f7 50%, #9333ea 50%)"
    }
    if (text == "fuchsia") {
      return "linear-gradient(to bottom right, #d946ef 50%, #c026d3 50%)"
    }
    if (text == "pink") {
      return "linear-gradient(to bottom right, #ec4899 50%, #db2777 50%)"
    }
    if (text == "rose") {
      return "linear-gradient(to bottom right, #f43f5e 50%, #e11d48 50%)"
    }
  }

  function formatNumber(num: any) {
    return num?.toString()?.padStart(4, '0');
  }
  const [notification, setNotification] = useState<any>();
  const [selectFrom, setSelectFrom] = useState<any>(0);
  const [money, setMoney] = useState<any>();

  return (
    <>
      {loaded &&
        <section className='px-4 mt-4 flex flex-col gap-4 h-full'>
          <div className="flex justify-between items-center p-2 rounded-md select-none">
            <div className="flex gap-2 items-center h-full">
              <div onClick={() => {
                if (app.prev == 0) {
                  app.setSubPage(0);
                  app.setPrev(0);
                } else if (app.prev == 1) {
                  app.setSubPage(1);
                  app.setPrev(0);
                } else {
                  app.setSubPage(0);
                  app.setPrev(0);
                }
              }} className="bg-dark5 hover:bg-dark4 cursor-pointer flex justify-center items-center p-4 rounded-2xl"><FaArrowLeft /></div>
              <div className="bg-dark5 p-2 rounded-md">{app?.selectedTransaction?.id}</div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center gap-2">
              {app.selectedTransaction.status == 1 &&
                <div className="flex flex-col">
                  <div className="text-lg font-bold">Успешно</div>
                  <div className="text-dark3">{moment(app.selectedTransaction?.created_at).format("DD MMM YYYY в HH:mm")}</div>
                </div>
              }
              {app.selectedTransaction.status == 0 &&
                <div className="flex flex-col">
                  <div className="text-lg font-bold">Создана</div>
                  <div className="text-dark3">{moment(app.selectedTransaction?.created_at).format("DD MMM YYYY в HH:mm")}</div>
                </div>
              }
              {app.selectedTransaction.status == 2 &&
                <div className="flex flex-col">
                  <div className="text-lg font-bold">В процессе</div>
                  <div className="text-dark3">{moment(app.selectedTransaction?.created_at).format("DD MMM YYYY в HH:mm")}</div>
                </div>
              }
              {app.selectedTransaction.status == 3 &&
                <div className="flex flex-col">
                  <div className="text-lg font-bold">Отклонена</div>
                  <div className="text-dark3">{moment(app.selectedTransaction?.created_at).format("DD MMM YYYY в HH:mm")}</div>
                </div>
              }
              {(app.selectedTransaction?.type == 1 || app.selectedTransaction?.type == 3) &&
                <div className="flex flex-col justify-between items-end font-semibold">
                  <div className="text-lg">-{app.selectedTransaction?.money}</div>
                  <div className="text-dark3">Отправлено</div>
                </div>
              }
              {(app.selectedTransaction?.type == 2 || app.selectedTransaction?.type == 4) &&
                <div className="flex flex-col justify-between items-end font-semibold">
                  <div className="text-lg text-green-500">+{app.selectedTransaction?.money}</div>
                  <div className="text-green-500">Получено</div>
                </div>
              }
              {app.selectedTransaction?.type == 5 &&
                <div className="flex flex-col justify-between items-end font-semibold">
                  <div className="text-lg">{app.selectedTransaction?.money}</div>
                  <div className="">Обмен</div>
                </div>
              }
            </div>
            {app.selectedTransaction?.type == 5 ?
              <div className="p-4 rounded-xl bg-dark2 flex flex-col gap-2">
                <div className="font-bold text-lg">Гуськоины</div>

              </div> :
              <div className="p-4 rounded-xl bg-dark2 flex flex-col gap-2">
                <div className="font-bold text-lg">Отправлено с карты</div>
                <div className="flex justify-between items-center rounded-md select-none">
                  <div className="flex gap-2 items-center h-full">
                    <div className="h-full w-16 rounded-md relative" style={{ background: getColor(app.selectedTransaction.fromCard?.color) }}>
                      {app.selectedTransaction.fromCard?.type == 0 &&
                        <div className="absolute bottom-0 right-0 m-1">
                          <div className="rounded-full w-2 h-2 bg-yellow-500"></div>
                        </div>
                      }
                    </div>
                    <div className="flex flex-col">
                      <div className="text-lg font-semibold">{app.selectedTransaction.fromCard.name}</div>
                      <div>{formatNumber(app.selectedTransaction.fromCard?.number)}</div>
                    </div>
                  </div>
                  <div className="text-lg">{numberWithSpaces(app.selectedTransaction.fromCard?.money)}</div>
                </div>
              </div>
            }
            <div className="p-4 rounded-xl bg-dark2 flex flex-col gap-2">
              <div className="font-bold text-lg">Отправлено на карту</div>
              <div className="flex justify-between items-center rounded-md select-none">
                <div className="flex gap-2 items-center h-full">
                  <div className="h-full w-16 rounded-md relative" style={{ background: getColor(app.selectedTransaction.toCard?.color) }}>
                    {app.selectedTransaction.toCard?.type == 0 &&
                      <div className="absolute bottom-0 right-0 m-1">
                        <div className="rounded-full w-2 h-2 bg-yellow-500"></div>
                      </div>
                    }
                  </div>
                  <div className="flex flex-col">
                    <div className="text-lg font-semibold">{app.selectedTransaction.toCard.name}</div>
                    <div>{formatNumber(app.selectedTransaction.toCard?.number)}</div>
                  </div>
                </div>
                <div className="text-lg">{numberWithSpaces(app.selectedTransaction.toCard?.money)}</div>
              </div>
            </div>
            {who != null &&
              <div className="flex flex-col gap-2 p-4 rounded-2xl bg-dark2">
                <div className="font-bold text-lg">Отправитель</div>
                <div className="flex gap-2 items-center">
                  <NextImage onError={(e) => {
                    e.currentTarget.srcset = "/Steve1.webp";
                  }} width={48} height={48} inAdmin={true} alt='profile avatar' src={'https://avatar.spworlds.ru/face/512/' + (who?.nickname)} />
                  <div className="flex flex-col">
                    <div className="text-lg font-bold">{who?.nickname}</div>
                  </div>
                </div>
              </div>
            }
            {app.selectedTransaction?.comment != null &&
              <div className="flex flex-col gap-2 p-4 rounded-2xl bg-dark2">
                <div className="font-bold text-lg">Комментарий</div>
                <div className="flex gap-2 items-center">
                  {app.selectedTransaction?.comment}
                </div>
              </div>
            }
          </div>
        </section >
      }
    </>
  )
}