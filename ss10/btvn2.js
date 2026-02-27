const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35,
};

    let isKeyPlayer;
    const addPerformanceScore =(player)=>{
        let performancePerMatch=((player.goals+player.assists)/player.matchesPlayed).toFixed(2);
        if(performancePerMatch>=1){
            isKeyPlayer=true
        }else{
            isKeyPlayer=false
        }
        let result={}
        result=
            console.log(`
name: ${player.name}
position: ${player.position}
goals: ${player.goals}
assists: ${player.assists}
matchesPlayed: ${player.matchesPlayed}
performancePerMatch: ${performancePerMatch}
isKeyPlayer: ${isKeyPlayer}
                `);
            
    }

addPerformanceScore(player)