const phone = [
  "+989393676765",
  "+989393456123",
  "+989393455465",
  "+989393456722",
  "+989393456765",
];
const result = phone[Math.floor(phone.length / 2)].replace("+98", "0");
console.log(result);
