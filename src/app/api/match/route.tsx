import { NextResponse } from "next/server";

// src/app/api/match/route.ts

const FICTIONAL_COUPLES = [
  { 
    id: "jim-pam", 
    name: "Jim & Pam", 
    metrics: { chaos: 3, romance: 6, extrovert: 4, ambition: 5, wit: 8 }, 
    quote: "Everything I have I owe to this job... this stupid, wonderful, boring, amazing job.", 
    image: "/matches/1.jpg" // Correct mapping
  },
  { 
    id: "walle-eve", 
    name: "Wall-E & Eve", 
    metrics: { chaos: 4, romance: 10, extrovert: 1, ambition: 10, wit: 2 }, 
    quote: "Directive?", 
    image: "/matches/2.jpg" 
  },
  { 
    id: "phil-claire", 
    name: "Phil & Claire", 
    metrics: { chaos: 7, romance: 8, extrovert: 9, ambition: 7, wit: 8 }, 
    quote: "We're a team. You're the sensible one, and I'm the one who makes it fun.", 
    image: "/matches/3.jpg" 
  },
  { 
    id: "jake-amy", 
    name: "Jake & Amy", 
    metrics: { chaos: 6, romance: 7, extrovert: 6, ambition: 9, wit: 9 }, 
    quote: "I love you. You're my dream girl.", 
    image: "/matches/4.jpg" 
  },
  { 
    id: "judy-nick", 
    name: "Judy & Nick", 
    metrics: { chaos: 7, romance: 5, extrovert: 5, ambition: 10, wit: 9 }, 
    quote: "It's called a hustle, sweetheart.", 
    image: "/matches/5.jpg" 
  },
  { 
    id: "michael-holly", 
    name: "Michael & Holly", 
    metrics: { chaos: 10, romance: 9, extrovert: 8, ambition: 4, wit: 10 }, 
    quote: "I've found my soup mate.", 
    image: "/matches/6.jpg" 
  },
  { 
    id: "andie-ben", 
    name: "Andie & Ben", 
    metrics: { chaos: 8, romance: 7, extrovert: 10, ambition: 8, wit: 9 }, 
    quote: "You can't lose a guy in ten days!", 
    image: "/matches/7.jpg" 
  },
  { 
    id: "jonathan-sara", 
    name: "Jonathan & Sara", 
    metrics: { chaos: 5, romance: 10, extrovert: 6, ambition: 6, wit: 5 }, 
    quote: "Maybe the absence of signs is a sign.", 
    image: "/matches/8.jpg" 
  },
  { 
    id: "kat-patrick", 
    name: "Kat & Patrick", 
    metrics: { chaos: 8, romance: 6, extrovert: 3, ambition: 7, wit: 10 }, 
    quote: "I hate the way you don't hate me, not even close, not even a little bit.", 
    image: "/matches/9.jpg" 
  },
  { 
    id: "gomez-morticia", 
    name: "Gomez & Morticia", 
    metrics: { chaos: 9, romance: 10, extrovert: 7, ambition: 6, wit: 8 }, 
    quote: "To live without you, only then would be torture.", 
    image: "/matches/10.jpg" 
  }
];

export async function POST(req: Request) {
  const { scores } = await req.json();

  let winner = FICTIONAL_COUPLES[0];
  let minDistance = Infinity;

  FICTIONAL_COUPLES.forEach(couple => {
    const d = Math.sqrt(
      Math.pow(scores.chaos - couple.metrics.chaos, 2) +
      Math.pow(scores.romance - couple.metrics.romance, 2) +
      Math.pow(scores.extrovert - couple.metrics.extrovert, 2) +
      Math.pow(scores.ambition - couple.metrics.ambition, 2) +
      Math.pow(scores.wit - couple.metrics.wit, 2)
    );

    if (d < minDistance) {
      minDistance = d;
      winner = couple;
    }
  });

  return NextResponse.json(winner);
}