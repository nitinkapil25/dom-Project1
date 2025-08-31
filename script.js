const users = [
  {
    name: "Nitin Kapil",
    mutualConnections: 12,
    location: "Mumbai",
    company: "Google",
    role: "Software Engineer at Google",
    status: "Online",
    profileImg: "https://thefederal.com/h-upload/2024/01/14/426807-kohli-laughs.webp",
    button : "connect"
  },
  {
    name: "Rahul Sharma",
    mutualConnections: 8,
    location: "Delhi",
    company: "Infosys",
    role: "Frontend Developer at Infosys",
    status: "Offline",
    profileImg: "https://images.unsplash.com/photo-1709746460096-3d4937052b20?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    button : "connect"
  },
  {
    name: "Priya Mehta",
    mutualConnections: 15,
    location: "Pune",
    company: "Wipro",
    role: "UI/UX Designer at Wipro",
    status: "Online",
    profileImg: "https://randomuser.me/api/portraits/women/21.jpg",
    button : "connect"
  },
  {
    name: "Aman Verma",
    mutualConnections: 5,
    location: "Bangalore",
    company: "Capgemini",
    role: "Backend Engineer at Capgemini",
    status: "Online",
    profileImg: "https://randomuser.me/api/portraits/men/13.jpg",
    button : "connect"
  },
  {
    name: "Sneha Gupta",
    mutualConnections: 20,
    location: "Hyderabad",
    company: "Microsoft",
    role: "Cloud Engineer at Microsoft",
    status: "Offline",
    profileImg: "https://randomuser.me/api/portraits/women/22.jpg",
    button : "connect"
  },
  {
    name: "Rohit Singh",
    mutualConnections: 10,
    location: "Noida",
    company: "Oracle",
    role: "Software Engineer at Oracle",
    status: "Online",
    profileImg: "https://randomuser.me/api/portraits/men/14.jpg",
    button : "connect"
  },
  {
    name: "Ananya Roy",
    mutualConnections: 18,
    location: "Kolkata",
    company: "Amazon",
    role: "Product Manager at Amazon",
    status: "Online",
    profileImg: "https://randomuser.me/api/portraits/women/23.jpg",
    button : "connect"
  },
  {
    name: "Vikram Chauhan",
    mutualConnections: 7,
    location: "Chennai",
    company: "Accenture",
    role: "Data Analyst at Accenture",
    status: "Offline",
    profileImg: "https://randomuser.me/api/portraits/men/15.jpg",
    button : "connect"
  },
  {
    name: "Kavya Reddy",
    mutualConnections: 13,
    location: "Gurgaon",
    company: "Adobe",
    role: "Graphic Designer at Adobe",
    status: "Online",
    profileImg: "https://randomuser.me/api/portraits/women/24.jpg",
    button : "connect"
  },
  {
    name: "Arjun Nair",
    mutualConnections: 9,
    location: "Kerala",
    company: "Oracle",
    role: "Database Admin at Oracle",
    status: "Offline",
    profileImg: "https://randomuser.me/api/portraits/men/16.jpg",
    button : "connect"
  }
];

var main = document.querySelector('.main')

function hero (){
    var sum = ''
users.forEach(function(elem,idx){ 
   let statusClass = elem.status.toLowerCase() === "online" ? "online" : "offline";

   sum = sum + `<div class="card">
        <div class="status ${statusClass}">● ${elem.status}</div>
        <div class="profile-img">
            <img src="${elem.profileImg}" alt="">
        </div>
        <h2>${elem.name}</h2>
        <p class="mutual">${elem.mutualConnections} mutual connections</p>

        <div class="info">
            <div class="tag"><i class="ri-map-pin-line"></i> ${elem.location}</div>
            <div class="tag"><i class="ri-briefcase-fill"></i>${elem.company}</div>
        </div>

        <p class="role">${elem.role}</p>
         <button class="btn" id="${idx}"> 
        ${elem.button === "connect" 
          ? `<i class="fa-solid fa-user-plus"></i> Connect` 
          : `<i class="fa-solid fa-paper-plane"></i> Message`}
    </button>
    </div>`
})


main.innerHTML = sum
}

hero()

// var btn = document.querySelector('button')

