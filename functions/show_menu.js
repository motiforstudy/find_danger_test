import input from "analiza-sync";
import getPeopleList from "./get_people_list.js";
import getCallRecords from "./get_call_records.js";
import searchPeopleByName from "./search_people_by_name.js";
import searchPeopleByAge from "./search_people_by_age.js";
import findDangerousPeople from "./find_dangerous_people.js";

export default async function showMenu(){
    let isWantToContineu = true;
    while (isWantToContineu){
        console.log("1: Get People List");
        console.log("2: Get Call Records/Transcription");
        console.log("3: Search People By Name");
        console.log("4: Search People By Age");
        console.log("5: Find Dangerous People");
        console.log("0: Exit");
        let userChoice = input("please choose what action do you want to do: ")
        switch(userChoice){
            case "1":
                await getPeopleList()
                break
            case "2":
                await getCallRecords()
                break
            case "3":
                await searchPeopleByName()
                break
            case "4":
                await searchPeopleByAge()
                break
            case "5":
                await findDangerousPeople()
                break
            case "0":
                isWantToContineu = false;
                break
            default:
                console.log("please enter good number");
                break
        }
    }
}