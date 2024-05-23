'use client';
import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import TransactionsCardList from "@/app/TransactionsCard";
import NextImage from "@/components/NextImage";
import moment from "moment";
import { useEffect, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaCheckCircle, FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar, FaArrowLeft, FaCircleExclamation, FaArrowRight, FaBan, FaCircleXmark } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function TransactionProc({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any, selectedTransaction: any, setSelectedTransaction: any, prev: any, setPrev: any } }) {
  const [transaction, setTransaction] = useState<any>(app.selectedTransaction);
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
    app.supabase
      .channel('room1')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transactions' }, (payload: any) => {
        updateRT()
      })
      .subscribe()


    /*const { data: cardD, error: cardDErr } = await app.supabase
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
    setCard(cardD);*/
    app.setLoaded(true);
    //setCoins(data?.coins)
  }

  async function updateRT() {
    const { data, error } = await app.supabase
      .from('transactions')
      .select()
      .eq('id', app.selectedTransaction?.id)
      .single()
    setTransaction(data);
  }

  return (
    <>
      {loaded &&
        <section className='px-4 mt-4 flex flex-col gap-4 h-full'>
          <div className="flex justify-between items-center p-2 rounded-md select-none">
            <div className="hidden gap-2 items-center h-full">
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
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 h-full pb-2">
            {(transaction?.status == 0 || transaction?.status == 2) &&
              <div className="flex flex-col gap-2 justify-center items-center h-full w-full">
                <div className="animate-spin"><AiOutlineLoading3Quarters size={64} /></div>
              </div>
            }
            {transaction?.status == 1 &&
              <div className="flex flex-col gap-2 justify-center items-center h-full w-full">
                <div className=""><FaCheckCircle size={64} /></div>
                <div className="font-bold text-2xl">Успешно</div>
              </div>
            }
            {transaction?.status == 3 &&
              <div className="flex flex-col gap-2 justify-center items-center h-full w-full">
                <div className=""><FaCircleXmark size={64} /></div>
                <div className="font-bold text-2xl">Отклонено</div>
              </div>
            }
            <div className="flex flex-col gap-2">
              <div className="bg-dark5 hover:bg-dark4 font-bold select-none cursor-pointer p-4 rounded-2xl w-full flex justify-center items-center gap-2" onClick={() => {
                updateRT()
              }}>Обновить вручную</div>
              <div className="bg-blue-500 hover:bg-blue-600 font-bold select-none cursor-pointer p-4 rounded-2xl w-full flex justify-center items-center gap-2" onClick={() => {
                app.setSubPage(0);
                app.setSelectedTransaction();
              }}>Домой</div>
            </div>
          </div>
        </section >
      }
    </>
  )
}