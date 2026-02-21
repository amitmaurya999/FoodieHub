import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiBowlOfRice } from "react-icons/gi";
import { LiaHouseDamageSolid } from "react-icons/lia";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
 const Categories=[
    {
        id:1,
        name:"ALL",
        category:"All",
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-green-600"/>,

    },
    {
        id:2,
        name:"Breakfast",
        category:"breakfast",
        icon:<MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
        id:3,
        name:"Soups",
        category:"soups",
        icon:<LuSoup className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
        id:4,
        name:"Pasta",
        category:"pasta",
        icon:<GiBowlOfRice className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
        id:5,
        name:"main_course",
        category:"main_course",
        icon:<LiaHouseDamageSolid className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
        id:6,
        name:"Pizza",
        category:"pizza",
        icon:<GiFullPizza className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
        id:7,
        name:"Burger",
        category:"burger",
        icon:<GiHamburger className="w-[60px] h-[60px] text-green-600"/>,
    },
]

export default Categories