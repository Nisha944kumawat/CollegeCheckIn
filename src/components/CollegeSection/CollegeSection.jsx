import React, { useState } from "react";
import "./CollegeSection.css";
import sec1 from "./sec1.png";
import sec2 from "./sec2.png";
import sec3 from "./sec3.png";
import sec4 from "./sec4.png";
import coll1 from "./coll1.jpeg";
import coll2 from "./coll2.jpeg";
import coll4 from "./coll4.jpeg";
import coll5 from "./coll5.jpeg";
import coll6 from "./coll6.jpeg";
import coll7 from "./coll7.jpeg";
import coll9 from "./coll9.jpeg";
import coll10 from "./coll10.jpeg";
import coll12 from "./coll12.jpeg";
import coll14 from "./coll14.jpeg";
import coll15 from "./coll15.jpeg";
import coll16 from "./coll16.jpeg";
import coll17 from "./coll17.jpeg";
import coll18 from "./coll18.jpeg";
import coll19 from "./coll19.jpeg";
import coll20 from "./coll20.jpeg";
import coll21 from "./coll21.jpeg";
import coll22 from "./coll22.jpeg";
import coll23 from "./coll23.jpeg";
import coll24 from "./coll24.jpeg";
import coll25 from "./coll25.jpeg";
import coll26 from "./coll26.jpeg";
import coll27 from "./coll27.jpeg";
import coll28 from "./coll28.jpeg";
import coll29 from "./coll29.jpeg";
import coll30 from "./coll30.jpeg";

import lg7 from "../Banner/lg7.png";
import lg4 from "../Banner/lg4.png";
import lg11 from "../Banner/lg11.png";
import lg6 from "../Banner/lg6.png";
import lg9 from "../Banner/lg9.png";
import lg5 from "../Banner/lg5.png";
import lg2 from "../Banner/lg2.png";
import lg13 from "../Banner/lg13.png";
import lg14 from "../Banner/lg14.png";
import lg1 from "../Banner/lg1.png";
import lg10 from "../Banner/lg10.png";
import lg15 from "../Banner/lg15.png";
import lg16 from "../Banner/lg16.png";
import lg17 from "../Banner/lg17.png";
import lg18 from "../Banner/lg18.png";
import lg19 from "../Banner/lg19.png";
import lg20 from "../Banner/lg20.png";
import lg8 from "../Banner/lg8.png";
import lg21 from "../Banner/lg21.png";  
import lg22 from "../Banner/lg22.png";
import lg3 from "../Banner/lg3.png";
import lg23 from "../Banner/lg23.png";
import lg24 from "../Banner/lg24.png";
import lg25 from "../Banner/lg25.png";
import lg26 from "../Banner/lg26.png";
import lg27 from "../Banner/lg27.png";

const courses = ["MBA", "MA", "BA", "B.Com", "BCA", "M.Sc", "BBA", "MCA", "M.Com", "Other"];

const collegeData = {
  "MBA": [
    {
      name: "Amet University",
      duration: "3 Years",
      fees: "₹1,12,000",
      students: "8,000 students enrolled",
      rating: "4.8",
      nirf:"20",
      budget:"1.2",
      image: coll5,
      logo: lg2,
    },
    {
      name: "Amity University",
      duration: "2 Years",
      fees: "₹94,525",
      students: "11,000 students enrolled",
      rating: "4.7",
      nirf:"27",
      budget:"1",
      image: coll2,
      logo: lg4,
    },
        {
      name: "Deen Dayal Upadhyaya Gorakhpur University",
      duration: "2 Years",
      fees: "₹52,500 ",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"1",
      image: coll7,
      logo: lg9,
    },
    {
      name: "Galgotias university",
      duration: "2 Years",
      fees: "₹76,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"1",
      image: coll14,
      logo: lg11,
    },
      {
      name: "GLA University",
      duration: "2 Years",
      fees: "₹97,000",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"1",
      image: coll15,
      logo: lg13,
    },
     {
      name: "Guru Kashi University",
      duration: "2 Years",
      fees: "₹1,00,000 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"1",
      image: coll16,
      logo: lg16,
    },
        {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹80,000",
      students: "10,000 students enrolled",
      rating: "4.5",
      nirf:"44",
      budget:"1",
      image: coll4,
      logo: lg6,
    },
      {
      name: "Jamia University",
      duration: "2 Years",
      fees: "₹1,03,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1.1",
      image: coll17,
      logo: lg19,
    },
        {
      name: "Jaypee University",
      duration: "2 Years",
      fees: "₹1,68,000",
      students: "6,000 students enrolled",
      rating: "4.5",
      nirf:"36",
      budget:"1.7",
      image: coll18,
      logo: lg20,
    },
        {
      name: "Chandigarh University",
      duration: "2 Years",
      fees: "₹2,00,000",
      students: "8,000 students enrolled",
      rating: "4.4",
      nirf:"65",
      budget:"2",
      image: coll6,
      logo: lg5,
    },
    {
      name: "Lovely Professional University",
      duration: "2 Years",
      fees: "₹1,61,600",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1.7",
      image: coll1,
      logo: lg7,
    },
        {
      name: "Manipal University",
      duration: "2 Years",
      fees: "₹1,48,750",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1.5",
      image: coll19,
      logo: lg8,
    },
        {
      name: "Shobhit University",
      duration: "2 Years",
      fees: "₹1,12,000",
      students: "5,000+ students enrolled",
      rating: "4.4",
      nirf:"72",
      budget:"1.2",
      image: coll20,
      logo: lg21,
    },
        {
      name: "Shoolini University Online",
      duration: "2 Years",
      fees: "₹1,30,000",
      students: "4,000+ students enrolled",
      rating: "4.3",
      nirf:"86",
      budget:"1.3",
      image: coll9,
      logo: lg14,
    },
        {
      name: "DY Patil University",
      duration: "2 Years",
      fees: "₹1,89,400",
      students: "4,000 students enrolled",
      rating: "4.2",
      nirf:"95",
      budget:"1.9",
      image: coll10,
      logo: lg1,
    },
        {
      name: "Uttaranchal University",
      duration: "2 Years",
      fees: "₹94,000",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"109",
      budget:"1",
      image: coll21,
      logo: lg22,
    },
        {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹1,80,000",
      students: "4,500 students enrolled",
      rating: "4.2",
      nirf:"120",
      budget:"1.8",
      image: coll12,
      logo: lg15,
    },
           {
      name: "Southern Methodist University",
      duration: "2 Years",
      fees: "₹99,000",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"1",
      image: coll22,
      logo: lg3,
    },
        {
      name: "Jagannath University",
      duration: "2 Years",
      fees: "1,20,000",
      students: "5,000 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1.2",
      image: coll23,
      logo: lg18,
    },
  ],
  "MA": [
       {
      name: "Andhra University",
      duration: "2 Years",
      fees: "₹14,000",
      students: "2,500 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.2",
      image: coll24,
      logo: lg10,
    },
    {
      name: "Amity University",
      duration: "2 Years",
      fees: "₹1,61,500",
      students: "2,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1.7",
      image: coll2,
      logo: lg4,
    },
    {
      name: "Deen Dayal Upadhyaya Gorakhpur University",
      duration: "2 Years",
      fees: "₹30,500",
      students: "3,000 students enrolled",
      rating: "4.6",
      nirf:"120",
      budget:"0.4",
      image: coll7,
      logo: lg9,
    },
        {
      name: "Galgotias university",
      duration: "2 Years",
      fees: "₹40,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"0.5",
      image: coll14,
      logo: lg11,
    },
     {
      name: "Guru Kashi University",
      duration: "2 Years",
      fees: "₹40,000 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"0.4",
      image: coll16,
      logo: lg16,
    },
        {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹21,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.3",
      image: coll4,
      logo: lg6,
    },
        {
      name: "Chandigarh University",
      duration: "2 Years",
      fees: "₹1,20,000 ",
      students: "2,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.2",
      image: coll6,
      logo: lg5,
    },
      {
      name: "Jamia University",
      duration: "2 Years",
      fees: "₹26,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.3",
      image: coll17,
      logo: lg19,
    },
    {
      name: "Lovely Professional University",
      duration: "2 Years",
      fees: "₹65,600",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.7",
      image: coll1,
      logo: lg7,
    },
      {
      name: "Manipal University",
      duration: "2 Years",
      fees: "₹72,000",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"0.8",
      image: coll19,
      logo: lg8,
    },
          {
      name: "Shoolini University Online",
      duration: "2 Years",
      fees: "₹42,000",
      students: "1,000+ students enrolled",
      rating: "4.3",
      nirf:"70",
      budget:"0.5",
      image: coll9,
      logo: lg14,
    },
          {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹72,000",
      students: "3,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"0.8",
      image: coll12,
      logo: lg15,
    },
          {
      name: "Southern Methodist University",
      duration: "2 Years",
      fees: "₹67,500",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"0.7",
      image: coll22,
      logo: lg3,
    },
     {
      name: "Jagannath University",
      duration: "2 Years",
      fees: "80,000",
      students: "5,000 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.8",
      image: coll23,
      logo: lg18,
    },

  ],
    "BA": [
    {
      name: "Andhra University",
      duration: "3 Years",
      fees: "₹15,000",
      students: "2,500 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.2",
      image: coll24,
      logo: lg10,
    },
    {
      name: "Amity University",
      duration: "3 Years",
      fees: "₹94,050",
      students: "3,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1",
      image: coll2,
      logo: lg4,
    },
     {
      name: "Jagannath University",
      duration: "3 Years",
      fees: "96,000",
      students: "5,000 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1",
      image: coll23,
      logo: lg18,
    },
     {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹27,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.3",
      image: coll4,
      logo: lg6,
    },
    {
      name: "Lovely Professional University",
      duration: "3 Years",
      fees: "₹98,400",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1",
      image: coll1,
      logo: lg7,
    },
        {
      name: "Chandigarh University",
      duration: "3 Years",
      fees: "₹1,66,668 ",
      students: "2,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.7",
      image: coll6,
      logo: lg5,
    },
     {
      name: "Guru Kashi University",
      duration: "3 Years",
      fees: "₹43,200 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"0.5",
      image: coll16,
      logo: lg16,
    },
      {
      name: "Uttaranchal University",
      duration: "3 Years",
      fees: "₹55,200",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"109",
      budget:"0.6",
      image: coll21,
      logo: lg22,
    },
      
          {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹72,000",
      students: "4,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"0.8",
      image: coll12,
      logo: lg15,
    },
            {
      name: "Southern Methodist University",
      duration: "3 Years",
      fees: "₹67,500",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"0.7",
      image: coll22,
      logo: lg3,
    },

  ],
    "B.Com": [
     {
      name: "Amity University",
      duration: "3 Years",
      fees: "₹94,050",
      students: "4,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1",
      image: coll2,
      logo: lg4,
    },
     {
      name: "Andhra University",
      duration: "3 Years",
      fees: "₹15,000",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"32",
      budget:"0.2",
      image: coll24,
      logo: lg10,
    },
     {
      name: "Chandigarh University",
      duration: "3 Years",
      fees: "₹39,300 ",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"32",
      budget:"0.4",
      image: coll6,
      logo: lg5,
    },
        {
      name: "Deen Dayal Upadhyaya Gorakhpur University",
      duration: "4 Years",
      fees: "₹36,500 ",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.4",
      image: coll7,
      logo: lg9,
    },
    {
      name: "GLA University",
      duration: "3 Years",
      fees: "₹60,000",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"0.6",
      image: coll15,
      logo: lg13,
    },
      {
      name: "Jagannath University",
      duration: "3 Years",
      fees: "96,000",
      students: "5,000 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.7",
      image: coll23,
      logo: lg18,
    },
    {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹30,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.3",
      image: coll4,
      logo: lg6,
    },
      {
      name: "Manipal University",
      duration: "3 Years",
      fees: "₹89,100",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1",
      image: coll19,
      logo: lg8,
    },
        {
      name: "Shoolini University Online",
      duration: "3 Years",
      fees: "₹85,000",
      students: "2,000+ students enrolled",
      rating: "4.3",
      nirf:"70",
      budget:"1",
      image: coll9,
      logo: lg14,
    },
           {
      name: "Southern Methodist University",
      duration: "3 Years",
      fees: "₹67,500",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"0.7",
      image: coll22,
      logo: lg3,
    },
        {
      name: "Jamia University",
      duration: "3 Years",
      fees: "₹42,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.5",
      image: coll17,
      logo: lg19,
    },
  ],
    "BCA": [
       {
      name: "Amet University",
      duration: "3 Years",
      fees: "₹60,000",
      students: "2,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.6",
      image: coll5,
      logo: lg2,
    },
    {
      name: "Amity University",
      duration: "3 Years",
      fees: "₹1,42,500",
      students: "5,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1.5",
      image: coll2,
      logo: lg4,
    },
         {
      name: "Galgotias university",
      duration: "4 Years",
      fees: "₹83,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"1",
      image: coll14,
      logo: lg11,
    },
     {
      name: "GLA University",
      duration: "3 Years",
      fees: "₹88,500",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"1",
      image: coll15,
      logo: lg13,
    },
     {
      name: "Guru Kashi University",
      duration: "3 Years",
      fees: "₹76,800 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"1",
      image: coll16,
      logo: lg16,
    },
          {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹37,500",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.4",
      image: coll4,
      logo: lg6,
    },
      {
      name: "Jamia University",
      duration: "3 Years",
      fees: "₹84,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1",
      image: coll17,
      logo: lg19,
    },
    {
      name: "Lovely Professional University",
      duration: "3 Years",
      fees: "₹1,22,400",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1.3",
      image: coll1,
      logo: lg7,
    },  {
      name: "Manipal University",
      duration: "3 Years",
      fees: "₹1,21,500",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1.3",
      image: coll19,
      logo: lg8,
    },
        {
      name: "Shobhit University",
      duration: "3 Years",
      fees: "₹1,32,000",
      students: "5,000+ students enrolled",
      rating: "4.4",
      nirf:"72",
      budget:"1.4",
      image: coll20,
      logo: lg21,
    },
      {
      name: "Shoolini University Online",
      duration: "3 Years",
      fees: "₹90,000",
      students: "2,000+ students enrolled",
      rating: "4.3",
      nirf:"70",
      budget:"1",
      image: coll9,
      logo: lg14,
    },
      {
      name: "Uttaranchal University",
      duration: "3 Years",
      fees: "₹96,000",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"109",
      budget:"1",
      image: coll21,
      logo: lg22,
    },
     
        {
      name: "Chandigarh University",
      duration: "3 Years",
      fees: "₹1,70,664 ",
      students: "4,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.8",
      image: coll6,
      logo: lg5,
    },
       {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹1,32,000",
      students: "4,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"1.4",
      image: coll12,
      logo: lg15,
    },
    
      
  ],
    "M.Sc": [
     {
      name: "Andhra University",
      duration: "2 Years",
      fees: "₹34,000",
      students: "2,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.4",
      image: coll24,
      logo: lg10,
    },
    {
      name: "Amity University",
      duration: "2 Years",
      fees: "₹2,30,000",
      students: "2,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"2.3",
      image: coll2,
      logo: lg4,
    },
     {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹27,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.3",
      image: coll4,
      logo: lg6,
    },
      {
      name: "Shoolini University Online",
      duration: "2 Years",
      fees: "₹1,20,000",
      students: "4,000+ students enrolled",
      rating: "4.3",
      nirf:"86",
      budget:"1.2",
      image: coll9,
      logo: lg14,
    },
      
        {
      name: "Chandigarh University",
      duration: "2 Years",
      fees: "₹1,46,668 ",
      students: "2,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.5",
      image: coll6,
      logo: lg5,
    },
    {
      name: "Lovely Professional University",
      duration: "2 Years",
      fees: "₹65,600",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.7",
      image: coll1,
      logo: lg7,
    },
  ],
 
    "BBA": [
   {
      name: "Amet University",
      duration: "3 Years",
      fees: "₹72,000",
      students: "2,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.8",
      image: coll5,
      logo: lg2,
    },
    {
      name: "Amity University",
      duration: "3 Years",
      fees: "₹1,56,750",
      students: "8,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1.6",
      image: coll2,
      logo: lg4,
    },
     {
      name: "Deen Dayal Upadhyaya Gorakhpur University",
      duration: "3 Years",
      fees: "₹57,500 ",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"120",
      budget:"0.6",
      image: coll7,
      logo: lg9,
    },
       {
      name: "Galgotias university",
      duration: "3 Years",
      fees: "₹77,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"0.8",
      image: coll14,
      logo: lg11,
    },
        {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹40,500",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.5",
      image: coll4,
      logo: lg6,
    },
       {
      name: "GLA University",
      duration: "3 Years",
      fees: "₹88,500",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"1",
      image: coll15,
      logo: lg13,
    },
        {
      name: "Chandigarh University",
      duration: "3 Years",
      fees: "₹1,68,000 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.7",
      image: coll6,
      logo: lg5,
    },
        {
      name: "Guru Kashi University",
      duration: "3 Years",
      fees: "₹76,800 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"0.8",
      image: coll16,
      logo: lg16,
    },
      {
      name: "Jamia University",
      duration: "3 Years",
      fees: "₹72,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.8",
      image: coll17,
      logo: lg19,
    },
     {
      name: "Jaypee University",
      duration: "3 Years",
      fees: "₹1,29,000",
      students: "6,000 students enrolled",
      rating: "4.5",
      nirf:"36",
      budget:"1.3",
      image: coll18,
      logo: lg20,
    },
    {
      name: "Lovely Professional University",
      duration: "3 Years",
      fees: "₹1,22,400",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1.3",
      image: coll1,
      logo: lg7,
    },
      {
      name: "Manipal University",
      duration: "3 Years",
      fees: "₹1,21,500",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1.3",
      image: coll19,
      logo: lg8,
    },
      {
      name: "Shobhit University",
      duration: "3 Years",
      fees: "₹1,32,000",
      students: "5,000+ students enrolled",
      rating: "4.4",
      nirf:"72",
      budget:"1.4",
      image: coll20,
      logo: lg21,
    },
        {
      name: "Shoolini University Online",
      duration: "3 Years",
      fees: "₹90,000",
      students: "2,000+ students enrolled",
      rating: "4.3",
      nirf:"70",
      budget:"1",
      image: coll9,
      logo: lg14,
    },
        {
      name: "DY Patil University",
      duration: "3 Years",
      fees: "₹1,45,400",
      students: "6,000 students enrolled",
      rating: "4.2",
      nirf:"44",
      budget:"1.5",
      image: coll10,
      logo: lg1,
    },
      {
      name: "Uttaranchal University",
      duration: "3 Years",
      fees: "₹96,000",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"109",
      budget:"1",
      image: coll21,
      logo: lg22,
    },
    
        {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹1,32,000",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"1.4",
      image: coll12,
      logo: lg15,
    },
    {
      name: "Jagannath University",
      duration: "3 Years",
      fees: "1,20,000",
      students: "5,000 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1.2",
      image: coll23,
      logo: lg18,
    },
  ],
  "MCA": [
   {
      name: "Lovely Professional University",
      duration: "2 Years",
      fees: "₹1,20,000",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1.2",
      image: coll1,
      logo: lg7,
    },
    {
      name: "Amity University",
      duration: "2 Years",
      fees: "₹1,61,500",
      students: "3,500 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1.7",
      image: coll2,
      logo: lg4,
    },
      {
      name: "DY Patil University",
      duration: "2 Years",
      fees: "₹1,40,000",
      students: "6,000 students enrolled",
      rating: "4.2",
      nirf:"44",
      budget:"1.5",
      image: coll10,
      logo: lg1,
    },
      {
      name: "Galgotias university",
      duration: "2 Years",
      fees: "₹84,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"1",
      image: coll14,
      logo: lg11,
    },
    {
      name: "GLA University",
      duration: "2 Years",
      fees: "₹86,000",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"1",
      image: coll15,
      logo: lg13,
    },
     {
      name: "Guru Kashi University",
      duration: "2 Years",
      fees: "₹90,000",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"1",
      image: coll16,
      logo: lg16,
    },
        {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹50,000",
      students: "5,000 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"1",
      image: coll4,
      logo: lg6,
    },
      {
      name: "Jamia University",
      duration: "2 Years",
      fees: "₹87,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"1",
      image: coll17,
      logo: lg19,
    },
      {
      name: "Manipal University",
      duration: "2 Years",
      fees: "₹1,42,200",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1.5",
      image: coll19,
      logo: lg8,
    },
      {
      name: "Shobhit University",
      duration: "2 Years",
      fees: "₹1,12,000",
      students: "5,000+ students enrolled",
      rating: "4.4",
      nirf:"72",
      budget:"1.2",
      image: coll20,
      logo: lg21,
    },
      {
      name: "Shoolini University Online",
      duration: "2 Years",
      fees: "₹1,30,000",
      students: "4,000+ students enrolled",
      rating: "4.3",
      nirf:"86",
      budget:"1.3",
      image: coll9,
      logo: lg14,
    },
      {
      name: "Uttaranchal University",
      duration: "2 Years",
      fees: "₹92,000",
      students: "5,000 students enrolled",
      rating: "4.2",
      nirf:"109",
      budget:"1",
      image: coll21,
      logo: lg22,
    },
   
        {
      name: "Chandigarh University",
      duration: "2 Years",
      fees: "₹1,40,000 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"20",
      budget:"1.4",
      image: coll6,
      logo: lg5,
    },
 {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹1,60,000",
      students: "3,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"1.6",
      image: coll12,
      logo: lg15,
    },
           {
      name: "Southern Methodist University",
      duration: "2 Years",
      fees: "₹88,200",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"1",
      image: coll22,
      logo: lg3,
    },
    
  ],
    "M.Com": [
      {
      name: "Andhra University",
      duration: "2 Years",
      fees: "₹14,000",
      students: "2,500 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.2",
      image: coll24,
      logo: lg10,
    },
    {
      name: "Amity University",
      duration: "2 Years",
      fees: "₹1,15,500",
      students: "2,000 students enrolled",
      rating: "4.7",
      nirf:"32",
      budget:"1.2",
      image: coll2,
      logo: lg4,
    },
    {
      name: "Deen Dayal Upadhyaya Gorakhpur University",
      duration: "2 Years",
      fees: "₹24,500 ",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"120",
      budget:"0.3",
      image: coll7,
      logo: lg9,
    },
         {
      name: "Galgotias university",
      duration: "2 Years",
      fees: "₹50,200",
      students: "5,000 students enrolled",
      rating: "4.6",
      nirf:"32",
      budget:"0.6",
      image: coll14,
      logo: lg11,
    },
     {
      name: "Guru Kashi University",
      duration: "2 Years",
      fees: "₹48,000 ",
      students: "3,000 students enrolled",
      rating: "4.4",
      nirf:"46",
      budget:"0.5",
      image: coll16,
      logo: lg16,
    },
        {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹20,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.2",
      image: coll4,
      logo: lg6,
    },
        {
      name: "Chandigarh University",
      duration: "2 Years",
      fees: "₹27,800",
      students: "4,000 students enrolled",
      rating: "4.5",
      nirf:"86",
      budget:"0.3",
      image: coll6,
      logo: lg5,
    },
    {
      name: "Lovely Professional University",
      duration: "2 Years",
      fees: "₹81,600",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"1",
      image: coll1,
      logo: lg7,
    },
      {
      name: "Manipal University",
      duration: "2 Years",
      fees: "₹97,200",
      students: "5,000 students enrolled",
      rating: "4.4",
      nirf:"70",
      budget:"1",
      image: coll19,
      logo: lg8,
    },
          {
      name: "Southern Methodist University",
      duration: "2 Years",
      fees: "₹67,500",
      students: "3,000 students enrolled",
      rating: "4.1",
      nirf:"151",
      budget:"0.7",
      image: coll22,
      logo: lg3,
    },
  ],
    "Other": [
     {
      name: "Guru Kashi University",
      duration: "2 Years",
      fees: "₹24,000",
      students: "1,500+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"0.3",
      image: coll16,
      logo: lg16,
      course:"MLIS",
    },
     {
      name: "Guru Kashi University",
      duration: "1 Year",
      fees: "₹15,000",
      students: "5,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"0.2",
      image: coll16,
      logo: lg16,
      course:"Diploma",
    },
        {
      name: "IIIT Vadodara",
      duration: "3 Years",
      fees: "₹2,25,000",
      students: "3,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"2.3",
      image: coll25,
      logo: lg17,
      course:"B.Sc.",
    },
     {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹45,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.5",
      image: coll4,
      logo: lg6,
      course:"B.Sc.",
    },
     {
      name: "Jain University",
      duration: "3 Years",
      fees: "₹45,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.5",
      image: coll4,
      logo: lg6,
      course:"BMS",
    },
     {
      name: "Jain University",
      duration: "2 Years",
      fees: "₹45,000",
      students: "3,500 students enrolled",
      rating: "4.5",
      nirf:"65",
      budget:"0.5",
      image: coll4,
      logo: lg6,
      course:"MSW",
    },
      {
      name: "Jamia University",
      duration: "2 Years",
      fees: "₹20,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.2",
      image: coll17,
      logo: lg19,
      course:"Certificate Course",
    },
     {
      name: "Jamia University",
      duration: "1 Years",
      fees: "₹15,000",
      students: "3,500 students enrolled",
      rating: "3.9",
      nirf:"95",
      budget:"0.2",
      image: coll17,
      logo: lg19,
      course:"Diploma",
    },
     {
      name: "Lovely Professional University",
      duration: "1 Year",
      fees: "₹40,800",
      students: "3,000 students enrolled",
      rating: "4.8",
      nirf:"27",
      budget:"0.5",
      image: coll1,
      logo: lg7,
      course:"Diploma",
    },
    {
      name: "Vivekananda University",
      duration: "2 Years",
      fees: "₹1,70,000",
      students: "3,000 students enrolled",
      rating: "4.2",
      nirf:"151",
      budget:"1.7",
      image: coll12,
      logo: lg15,
      course:"MSDS",
    },
     {
      name: "K. J. Somaiya Institute of Management",
      duration: "15 Months",
      fees: "₹3,45,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"3.5",
      image: coll26,
      logo: lg23,
      course:"EMBA",
    },
    {
      name: "IMI Kolkata",
      duration: "2 Years",
      fees: "₹2,50,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"2.5",
      image: coll27,
      logo: lg24,
      course:"PGDM",
    },
     {
      name: "MDI Murshidabad",
      duration: "2 Years",
      fees: "₹6,87,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"6.9",
      image: coll28,
      logo: lg25,
      course:"PGDMB",
    },
    {
      name: "IMT Ghaziabad",
      duration: "2 Years",
      fees: "₹1,60,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"1.6",
      image: coll29,
      logo: lg26,
      course:"PGDM",
    },
     {
      name: "IMT Ghaziabad",
      duration: "15 Months",
      fees: "₹1,10,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"1.1",
      image: coll29,
      logo: lg26,
      course:"EPGDM",
    },
     {
      name: "Symbiosis Centre for Distance Learning ( SCDL)",
      duration: "15 Months",
      fees: "₹1,17,000",
      students: "2,000+ students enrolled",
      rating: "4.4",
      nirf:"109",
      budget:"1.2",
      image: coll30,
      logo: lg27,
      course:"Executive PGDM",
    },
  ],
};

export default function CollegeSection({ setShowForm }) {
  const [selectedCourse, setSelectedCourse] = useState("MBA");
  

  const data = collegeData[selectedCourse] || [];
  // Fees convert to number
const getFeesValue = (fees) => {
  return Number(fees.replace(/[₹, ]/g, ""));
};

// 1️⃣ Students Top Choice -> Highest Rating First
const topChoiceData = [...data].sort(
  (a, b) => parseFloat(b.rating) - parseFloat(a.rating)
);

// 2️⃣ Top NIRF Ranked -> Lowest Rank First
const nirfData = [...data].sort(
  (a, b) => parseInt(a.nirf) - parseInt(b.nirf)
);

// 3️⃣ Assured Programs
// Best Rating + Best NIRF + Low Fees
const assuredData = [...data].sort((a, b) => {
  const scoreA =
    parseFloat(a.rating) * 50 -
    parseInt(a.nirf) -
    getFeesValue(a.fees) / 10000;

  const scoreB =
    parseFloat(b.rating) * 50 -
    parseInt(b.nirf) -
    getFeesValue(b.fees) / 10000;

  return scoreB - scoreA;
});

// 4️⃣ Best Budget -> Lowest Fees First
const budgetData = [...data].sort(
  (a, b) => getFeesValue(a.fees) - getFeesValue(b.fees)
);
  const [activeSection, setActiveSection] = useState("topChoice");

  return (
    <div className="college-section container" id="college-section">

      {/* HEADING */}
      <h2 className="heading text-center">
        Find the perfect college for you
      </h2>

      <div className="mobile-tabs">
  <button onClick={() => setActiveSection("topChoice")}>Top Choice</button>
  <button onClick={() => setActiveSection("nirf")}>Top NIRF</button>
  <button onClick={() => setActiveSection("assured")}>Assured</button>
  <button onClick={() => setActiveSection("budget")}>Budget</button>
</div>

      {/* FILTER BUTTONS */}
      <div className="course-buttons text-center">
        {courses.map((course, index) => (
          <button
            key={index}
            className={`course-btn ${selectedCourse === course ? "active" : ""}`}
            onClick={() => setSelectedCourse(course)}
          >
            {course}
          </button>
        ))}
      </div>

      {/* MAIN SECTION 1st*/}
      <div className={`row mt-5 section ${activeSection === "topChoice" ? "show" : ""}`}>
        {/* LEFT */}
        <div className="col-md-3 left-box text-center">
          <h5>🏆 Students Top Choice</h5>
          <img src={sec1} alt="student" />
        </div>

        {/* RIGHT SLIDER */}
        <div className="col-md-9 slider-container">

          <div className="slider">
            {topChoiceData.map((item, index) => (
              <div className="college-card" key={index}>

                <div className="image-box">
                  <img src={item.image} alt="" />

                  <div className="rating">
                    ⭐ Students Rated {item.rating}
                  </div>

                  <div className="logo">
                      <img src={item.logo} alt="logo" />
                  </div>
                </div>

                <div className="card-body">
                  <h5>{item.name}</h5>

                  <div className="info">
                    <span>🎓 {selectedCourse}</span>
                    <span>⏱ {item.duration}</span>
                    <span>💰 {item.fees}</span>
                  </div>
                   
                     {/* 👇 NEW LINE */}
                      {selectedCourse === "Other" && item.course && (
                         <p className="course-name">🎓{item.course}</p>
                       )}
                  <p className="students">{item.students}</p>

                  <div className="btn-group">
                    <button className="btn-outline" onClick={() => setShowForm(true)} >
                      Brochure
                    </button>
                    <button className="btn-filled" onClick={() => setShowForm(true)}>
                      Apply
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          

        </div>
      </div>
       {/* MAIN SECTION 2nd*/}
      <div className={`row mt-5 section ${activeSection === "nirf" ? "show" : ""}`}>
        {/* LEFT */}
        <div className="col-md-3 left-box text-center">
          <h5>🏆 Top NIRF Ranked</h5>
          <img src={sec2} alt="student" />
        </div>

        {/* RIGHT SLIDER */}
        <div className="col-md-9 slider-container">

          <div className="slider">
            {nirfData.map((item, index) => (
              <div className="college-card" key={index}>

                <div className="image-box">
                  <img src={item.image} alt="" />

                  <div className="rating">
                    🏆 NIRF # {item.nirf}
                  </div>

                  <div className="logo">
                      <img src={item.logo} alt="logo" />
                  </div>
                </div>

                <div className="card-body">
                  <h5>{item.name}</h5>

                  <div className="info">
                    <span>🎓 {selectedCourse}</span>
                    <span>⏱ {item.duration}</span>
                    <span>💰 {item.fees}</span>
                  </div>
                     {/* 👇 NEW LINE */}
                      {selectedCourse === "Other" && item.course && (
                         <p className="course-name">🎓{item.course}</p>
                       )}
                  <p className="students">{item.students}</p>

                  <div className="btn-group">
                    <button className="btn-outline" onClick={() => setShowForm(true)}>
                      Brochure
                    </button>
                    <button className="btn-filled" onClick={() => setShowForm(true)}>
                      Apply
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          

        </div>
      </div>
       {/* MAIN SECTION 3rd*/}
      <div className={`row mt-5 section ${activeSection === "assured" ? "show" : ""}`}>

        {/* LEFT */}
        <div className="col-md-3 left-box text-center">
          <h5>🏆 Assured Programs</h5>
          <img src={sec3} alt="student" />
        </div>

        {/* RIGHT SLIDER */}
        <div className="col-md-9 slider-container">

          <div className="slider">
            {assuredData.map((item, index) => (
              <div className="college-card" key={index}>

                <div className="image-box">
                  <img src={item.image} alt="" />

                  <div className="rating">
                  👉 Our Recommended 
                  </div>

                  <div className="logo">
                      <img src={item.logo} alt="logo" />
                  </div>
                </div>

                <div className="card-body">
                  <h5>{item.name}</h5>

                  <div className="info">
                    <span>🎓 {selectedCourse}</span>
                    <span>⏱ {item.duration}</span>
                    <span>💰 {item.fees}</span>
                  </div>
                     {/* 👇 NEW LINE */}
                      {selectedCourse === "Other" && item.course && (
                         <p className="course-name">🎓{item.course}</p>
                       )}
                  <p className="students">{item.students}</p>

                  <div className="btn-group">
                    <button className="btn-outline" onClick={() => setShowForm(true)}>
                      Brochure
                    </button>
                    <button className="btn-filled" onClick={() => setShowForm(true)} >
                      Apply
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          

        </div>
      </div>
       {/* MAIN SECTION 4th */}
      <div className={`row mt-5 section ${activeSection === "budget" ? "show" : ""}`}>
        {/* LEFT */}
        <div className="col-md-3 left-box text-center">
          <h5>🏆 Best Budget 💰</h5>
          <img src={sec4} alt="student" />
        </div>

        {/* RIGHT SLIDER */}
        <div className="col-md-9 slider-container">

          <div className="slider">
            {budgetData.map((item, index) => (
              <div className="college-card" key={index}>

                <div className="image-box">
                  <img src={item.image} alt="" />

                  <div className="rating">
                    💰 Under {item.budget} Lakh
                  </div>

                  <div className="logo">
                      <img src={item.logo} alt="logo" />
                  </div>
                </div>

                <div className="card-body">
                  <h5>{item.name}</h5>

                  <div className="info">
                    <span>🎓 {selectedCourse}</span>
                    <span>⏱ {item.duration}</span>
                    <span>💰 {item.fees}</span>
                  </div>
                     {/* 👇 NEW LINE */}
                      {selectedCourse === "Other" && item.course && (
                         <p className="course-name">🎓{item.course}</p>
                       )}
                  <p className="students">{item.students}</p>

                  <div className="btn-group">
                    <button className="btn-outline" onClick={() => setShowForm(true)}>
                      Brochure
                    </button>
                    <button className="btn-filled" onClick={() => setShowForm(true)}>
                      Apply
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          

        </div>
      </div>
      

 

    </div>
  );
}