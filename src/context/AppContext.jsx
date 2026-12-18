import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {api} from '../services/api';
const AppContext=createContext(null);
export function AppProvider({children}) {
 const [data,setData]=useState({vehicles:[],services:[],dealers:[],users:[],appointments:[]});
 const [loading,setLoading]=useState(true),[error,setError]=useState('');
 const [user,setUser]=useState({id:'u1',name:'Aarav Sharma',role:'customer'});
 const [refresh,setRefresh]=useState(0);
 useEffect(()=>{let alive=true;setLoading(true);setError('');Promise.all([api.vehicles(),api.services(),api.dealers(),api.users(),api.appointments()]).then(([vehicles,services,dealers,users,appointments])=>{if(alive)setData({vehicles,services,dealers,users,appointments})}).catch(()=>{if(alive)setError('Could not connect to the demo API. Start JSON Server on port 3001 and retry.')}).finally(()=>alive&&setLoading(false));return()=>{alive=false}},[refresh]);
 const value=useMemo(()=>({data,loading,error,user,setUser,retry:()=>setRefresh(x=>x+1),book:async payload=>{await api.book(payload);setRefresh(x=>x+1)}}),[data,loading,error,user]);
 return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export const useApp=()=>useContext(AppContext);
