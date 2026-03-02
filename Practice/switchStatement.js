function runTest(testType){
    switch (testType.toLowerCase()) {
        case "Smoke":
            console.log("Running Smoke Test");
            break;

        case"Sanity":
        console.log("Running Sanity Test");    
        
            break;

            case"Regression":
        console.log("Running Sanity Test");
        break;

        default:
            console.log("Running Smoke Test is Default");
    }
}
   runTest("Smoke");