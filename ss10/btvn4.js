const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 90 },
    { name: "Mbappe", years: 7, salary: 85 },
    { name: "Haaland", years: 5, salary: 80 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Benzema", years: 19, salary: 75 },
];

const analyzeSalary=(minYears, teamPlayers) =>{
    let result={}
    let newArray=teamPlayers.filter((el)=>{
        return el.years>= minYears
    })
    let totalSalary=newArray.reduce((acc,cur)=>{
        return acc + cur.salary
    },0)
    result.totalSalary=totalSalary

    // tính lương min
    let minTotal=newArray.reduce((acc,cur)=>{
        return acc > cur.salary ? cur.salary : acc
    },10000)
    if(minTotal==10000){
        minTotal=0
    }
    // lương max
    let maxTotal=newArray.reduce((acc,cur)=>{
        return acc > cur.salary ? acc : cur.salary
    },0)
    let playerMin;
    newArray.forEach((el)=>{
        if(el.salary==minTotal){
            playerMin=el.name
        }
    })
    let playerMax;
    newArray.forEach((el)=>{
        if(el.salary==maxTotal){
            playerMax=el.name
        }
    })
    let highestPaid={}
    let lowestPaid={}
    highestPaid.name=playerMax
    highestPaid.salary=maxTotal
    lowestPaid.name=playerMin
    lowestPaid.salary=minTotal
    result.highestPaid=highestPaid
    result.lowestPaid=lowestPaid
    return result
} 

let minYears=+prompt("Nhập số năm tối thiểu")
console.log(analyzeSalary(minYears,players));
