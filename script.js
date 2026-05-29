// HTML se elements ko select kar rahe hain

const monthYear = document.getElementById("monthYear");
// Month aur year show karne wala heading select kiya

const dates = document.getElementById("dates");
// Dates show karne wala container select kiya

const prev = document.getElementById("prev");
// Previous button select kiya

const next = document.getElementById("next");
// Next button select kiya



// Current date store kar rahe hain

let currentDate = new Date();
// Aaj ki current date aur time store ho gaya



// Calendar render karne ka function

function renderCalendar() {

    // Current year nikal rahe hain

    const year = currentDate.getFullYear();

    // Current month nikal rahe hain

    const month = currentDate.getMonth();




    // Month ka first day nikal rahe hain

    const firstDay = new Date(year, month, 1).getDay();

    /*
        Example:

        new Date(year, month, 1)

        Month ki first date banata hai

        .getDay() weekday return karta hai

        0 = Sunday
        1 = Monday
        2 = Tuesday
    */




    // Month ki last date nikal rahe hain

    const lastDate = new Date(year, month + 1, 0).getDate();

    /*
        month + 1 = next month

        date 0 = previous month ki last date

        Example:

        new Date(2026, 5, 0)

        Output:
        31 May 2026
    */




    // Aaj ki real current date

    const today = new Date();




    // Months ke names ka array

    const months = [

        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];




    // Month aur year screen par show karna

    monthYear.innerText = `${months[month]} ${year}`;

    /*
        Example Output:

        May 2026
    */




    // Purani dates remove karna

    dates.innerHTML = "";




    // Empty boxes create karna

    for (let i = 0; i < firstDay; i++) {

        dates.innerHTML += `<div></div>`;
    }

    /*
        Agar month Wednesday se start ho raha hai
        toh Sunday Monday Tuesday ke empty boxes banenge
    */




    // Dates generate karna

    for (let day = 1; day <= lastDate; day++) {




        // Check kar rahe hain kya ye aaj ki date hai

        const isToday =

            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();




        // Dates ko HTML me add karna

        dates.innerHTML += `
        
            <div 
                class="${isToday ? "today" : ""}"
                onclick="showDate(${day})"
            >
                ${day}
            </div>
        `;

        /*
            Agar aaj ki date hai:

            class="today"

            warna:

            class=""
        */




        /*
            onclick="showDate(${day})"

            Jab user kisi date pe click karega
            tab showDate function chalega
        */
    }
}




// Date click hone par alert show karna

function showDate(day) {

    // Current month

    const month = currentDate.getMonth() + 1;

    // Current year

    const year = currentDate.getFullYear();




    // Alert popup

    alert(`Selected Date: ${day}/${month}/${year}`);
}




// Previous button event

prev.addEventListener("click", () => {

    // Previous month par jana

    currentDate.setMonth(currentDate.getMonth() - 1);




    // Calendar dubara render karna

    renderCalendar();
});




// Next button event

next.addEventListener("click", () => {

    // Next month par jana

    currentDate.setMonth(currentDate.getMonth() + 1);




    // Calendar dubara render karna

    renderCalendar();
});




// Page load hote hi calendar show karna

renderCalendar();