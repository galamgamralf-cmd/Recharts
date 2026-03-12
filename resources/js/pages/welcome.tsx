import React from 'react';
import Linechart from "../components/LineChart";
import Barchart from "../components/Barchart";
import Areachart from "@/components/AreaChart";
import { ComposedChart } from 'recharts';

export default function Welcome() {
  return (
    <div> 
      <div>My very first data visualization galamgam</div>

 <Linechart />
 <Barchart />
 <Areachart />
    </div>


  );
}