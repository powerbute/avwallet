'use client';

import NextImage from "@/components/NextImage";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaExclamation, FaStar } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import 'moment/locale/ru';

export default function TransactionsCardList({ app }: { app: { supabase: any, userData: any, setUserData: any, authData: any, selectedCard: any, selectedTransaction: any, setSelectedTransaction: any, setSubPage: any, setPrev: any } }) {
  const [loaded, setLoaded] = useState(false);
  const [loaded1, setLoaded1] = useState(false);
  const [transactions, setTransactions] = useState<any>();

  function formatNumber(num: any) {
    return num?.toString()?.padStart(4, '0');
  }

  useEffect(() => {
    if (!loaded1) {
      getTransactions();
      setLoaded1(true);
    }
  })

  async function getTransactions() {
    const fArr: any = [];
    const { data: a3, error: a4 } = await app.supabase
      .from('transactions')
      .select()
      .eq("from", app.selectedCard)
      .eq("type", 1)
      .order('id', { ascending: false })
    if (a3?.length > 0) {
      for (let c = 0; c < a3?.length; c++) {
        fArr.push(a3[c]);
      }
    }
    const { data: a5, error: a6 } = await app.supabase
      .from('transactions')
      .select()
      .eq("to", app.selectedCard)
      .eq("type", 2)
      .order('id', { ascending: false })
    if (a5?.length > 0) {
      for (let c = 0; c < a5?.length; c++) {
        fArr.push(a5[c]);
      }
    }
    const { data: a7, error: a8 } = await app.supabase
      .from('transactions')
      .select()
      .eq("to", app.selectedCard)
      .eq("type", 5)
      .order('id', { ascending: false })
    if (a7?.length > 0) {
      for (let c = 0; c < a7?.length; c++) {
        fArr.push(a7[c]);
      }
    }
    const uniqueObjects: any = [];
    const idsSet: any = new Set();

    fArr.forEach((obj: any) => {
      if (!idsSet.has(obj?.id)) {
        uniqueObjects.push(obj);
        idsSet.add(obj?.id);
      }
    });
    uniqueObjects.sort((a: any, b: any) => new Date(b?.created_at).getTime() - new Date(a?.created_at).getTime());
    console.log(uniqueObjects)
    setTransactions(uniqueObjects);
    setLoaded(true);
  }

  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function makeid(length: any) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      counter += 1;
    }
    return result;
  }

  if (!loaded) return (
    <div className="h-full w-full flex flex-col gap-2">
      <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
    </div>
  )

  if (loaded) return (
    <div className="flex flex-col gap-2">
      <div className="font-semibold text-lg">История транзакций</div>
      {transactions?.map((e: any) =>
        <Transaction key={makeid(10)} app={{ supabase: app.supabase, e: e, selectedTransaction: app.selectedTransaction, setSelectedTransaction: app.setSelectedTransaction, setSubPage: app.setSubPage, setPrev: app.setPrev }} />
      )}
    </div>
  )
  return (<></>)
}

function Transaction({ app }: { app: { supabase: any, e: any, selectedTransaction: any, setSelectedTransaction: any, setSubPage: any, setPrev: any } }) {
  const [loaded, setLoaded] = useState(false);
  const [loaded1, setLoaded1] = useState(false);
  const [userData, setUserData] = useState<any>();
  const [who, setWho] = useState<any>();
  const [fromCard, setFromCard] = useState<any>();
  const [toCard, setToCard] = useState<any>();

  useEffect(() => {
    if (!loaded1) {
      loadInfo();
      setLoaded1(true);
    }
  })

  async function loadInfo() {
    if (app?.e?.from == undefined || app?.e?.to == undefined) return;
    if (app?.e?.from != 0) {
      const { data: fromC, error: err1 } = await app.supabase
        .from('cards')
        .select()
        .eq("id", app.e?.from)
        .single()
      setFromCard(fromC);
      if (app.e?.type == 2) {
        if (app.e?.who != null) {
          const { data: user, error: err3 } = await app.supabase
            .from('users')
            .select("passid, nickname, surname")
            .eq("passid", app.e?.who)
            .single()
          setWho(user);
        }
        const { data: user, error: err3 } = await app.supabase
          .from('users')
          .select("passid, nickname, surname")
          .eq("passid", fromC?.owner)
          .single()
        setUserData(user);
      }
    }
    const { data: toC, error: err2 } = await app.supabase
      .from('cards')
      .select()
      .eq("id", app.e?.to)
      .single()
    setToCard(toC);
    if (app.e?.type == 1) {
      const { data: user, error: err3 } = await app.supabase
        .from('users')
        .select("passid, nickname, surname")
        .eq("passid", toC?.owner)
        .single()
      setUserData(user);
    }
    setLoaded(true);
  }

  if (!loaded) {
    <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
  }

  if (app.e?.type == 1 && loaded && userData != null) return (
    <div onClick={() => {
      app.setSelectedTransaction({ id: app.e?.id, status: app.e?.status, type: 1, user: userData?.nickname, who: app.e?.who, comment: app.e?.comment, created_at: app.e?.created_at, money: app.e?.money, oldmoney: app.e?.oldmoney, newmoney: app.e?.newmoney, fromCard: fromCard, toCard: toCard });
      app.setPrev(1);
      app.setSubPage(5);
    }} className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
      <div className="flex gap-2 items-center">
        <NextImage onError={(e) => {
          e.currentTarget.srcset = "/Steve1.webp";
        }} width={48} height={48} inAdmin={true} alt='profile avatar' src={'https://avatar.spworlds.ru/face/512/' + (userData?.nickname)} />
        <div className="flex justify-between flex-col">
          <div className="font-semibold text-lg">{userData?.nickname}</div>
          <div className="text-dark3">{moment(app.e?.created_at).format("DD MMM YYYY в HH:mm")}</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end font-semibold">
        <div className="text-lg flex items-center gap-2">{app.e?.status == 3 && <div className="p-1 rounded-full bg-red-500"><FaExclamation size={12} /></div>}-{app.e?.money.toFixed(2)}</div>
        <div className="text-dark3">Отправлено</div>
      </div>
    </div>
  )
  if (app.e?.type == 2 && loaded && who != null) return (
    <div onClick={() => {
      app.setSelectedTransaction({ id: app.e?.id, status: app.e?.status, type: 2, user: userData?.nickname, who: app.e?.who, comment: app.e?.comment, created_at: app.e?.created_at, money: app.e?.money, oldmoney: app.e?.oldmoney, newmoney: app.e?.newmoney, fromCard: fromCard, toCard: toCard });
      app.setPrev(1);
      app.setSubPage(5);
    }} className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
      <div className="flex gap-2 items-center">
        <NextImage onError={(e) => {
          e.currentTarget.srcset = "/Steve1.webp";
        }} width={48} height={48} inAdmin={true} alt='profile avatar' src={'https://avatar.spworlds.ru/face/512/' + (who?.nickname)} />
        <div className="flex justify-between flex-col">
          <div className="font-semibold text-lg">{who?.nickname}</div>
          <div className="text-dark3">{moment(app.e?.created_at).format("DD MMM YYYY в HH:mm")}</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end font-semibold">
        <div className="text-lg text-green-500 flex items-center gap-2">{app.e?.status == 3 && <div className="p-1 rounded-full bg-red-500"><FaExclamation size={12} /></div>}+{app.e?.money.toFixed(2)}</div>
        <div className="text-green-500">Получено</div>
      </div>
    </div>
  )
  if (app.e?.type == 3 && loaded && toCard != null) return (
    <div onClick={() => {
      app.setSelectedTransaction({ id: app.e?.id, status: app.e?.status, type: 3, user: toCard?.name, who: app.e?.who, comment: app.e?.comment, created_at: app.e?.created_at, money: app.e?.money, oldmoney: app.e?.oldmoney, newmoney: app.e?.newmoney, fromCard: fromCard, toCard: toCard });
      app.setPrev(1);
      app.setSubPage(5);
    }} className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
      <div className="flex gap-2 items-center">
        <div className="w-12 h-12 rounded-md bg-dark3"></div>
        <div className="flex justify-between flex-col">
          <div className="font-semibold text-lg">{toCard?.name}</div>
          <div className="text-dark3">{moment(app.e?.created_at).format("DD MMM YYYY в HH:mm")}</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end font-semibold">
        <div className="text-lg flex items-center gap-2">{app.e?.status == 3 && <div className="p-1 rounded-full bg-red-500"><FaExclamation size={12} /></div>}-{app.e?.money.toFixed(2)}</div>
        <div className="text-dark3">Отправлено</div>
      </div>
    </div>
  )
  if (app.e?.type == 4 && loaded && fromCard != null) return (
    <div onClick={() => {
      app.setSelectedTransaction({ id: app.e?.id, status: app.e?.status, type: 4, user: fromCard?.name, who: app.e?.who, comment: app.e?.comment, created_at: app.e?.created_at, money: app.e?.money, oldmoney: app.e?.oldmoney, newmoney: app.e?.newmoney, fromCard: fromCard, toCard: toCard });
      app.setPrev(1);
      app.setSubPage(5);
    }} className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
      <div className="flex gap-2 items-center">
        <div className="w-12 h-12 rounded-md bg-dark3"></div>
        <div className="flex justify-between flex-col">
          <div className="font-semibold text-lg">{fromCard?.name}</div>
          <div className="text-dark3">{moment(app.e?.created_at).format("DD MMM YYYY в HH:mm")}</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end font-semibold">
        <div className="text-lg text-green-500 flex items-center gap-2">{app.e?.status == 3 && <div className="p-1 rounded-full bg-red-500"><FaExclamation size={12} /></div>}+{app.e?.money.toFixed(2)}</div>
        <div className="text-green-500">Получено</div>
      </div>
    </div>
  )
  if (app.e?.type == 5 && loaded && toCard != null) return (
    <div onClick={() => {
      app.setSelectedTransaction({ id: app.e?.id, status: app.e?.status, type: 5, user: toCard?.name, created_at: app.e?.created_at, money: app.e?.money, oldmoney: app.e?.oldmoney, newmoney: app.e?.newmoney, fromCard: fromCard, toCard: toCard });
      app.setPrev(1);
      app.setSubPage(5);
    }} className="p-2 hover:bg-dark4 cursor-pointer select-none flex justify-between">
      <div className="flex gap-2 items-center">
        <div className="w-12 h-12 rounded-md bg-blue-500 flex justify-center items-center">
          <GiGoose size={28} />
        </div>
        <div className="flex justify-between flex-col">
          <div className="font-semibold text-lg">Обмен: {toCard?.name}</div>
          <div className="text-dark3">{moment(app.e?.created_at).format("DD MMM YYYY в HH:mm")}</div>
        </div>
      </div>
      <div className="flex flex-col justify-between items-end font-semibold">
        <div className="text-lg flex items-center gap-2">{app.e?.status == 3 && <div className="p-1 rounded-full bg-red-500"><FaExclamation size={12} /></div>}{app.e?.money.toFixed(2)}</div>
        <div className="">Обмен</div>
      </div>
    </div>
  )

  return (<></>)
}