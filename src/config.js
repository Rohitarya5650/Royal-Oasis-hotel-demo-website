// Edit this file to rebrand: name, contact, prices, images. All details are DEMO content.
const u=(id,w,h)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
export const img=u;
export const hotel={name:'THE ROYAL OASIS',tagline:'Where Luxury Meets Serenity.',location:'Demo City, Demo Country',
phone:'+00 000 000 0000',email:'hello@royaloasis.example',address:'1 Demo Avenue, Demo City (fictional address)',whatsapp:'0000000000',currency:'$',
hours:[['Breakfast','07:00 – 10:30'],['Lunch','12:30 – 15:00'],['Dinner','19:00 – 23:00']]};
export const nav=[['/','Home'],['/rooms','Rooms'],['/dining','Dining'],['/experiences','Experiences'],['/gallery','Gallery'],['/contact','Contact']];
export const rooms=[
{name:'Deluxe Room',size:'38 m²',bed:'1 King bed',price:180,photo:'1631049307264-da0ec9d70304',pos:'center',amen:['City view','Rain shower','Nespresso']},
{name:'Premium Room',size:'46 m²',bed:'1 King bed',price:260,photo:'1582719478250-c89cae4dc85b',pos:'center',amen:['Pool view','Soaking tub','Lounge corner']},
{name:'Executive Suite',size:'72 m²',bed:'1 King bed + sofa bed',price:420,photo:'1590490360182-c33d57733427',pos:'center',amen:['Separate living room','Butler call','Terrace']},
{name:'Presidential Suite',size:'140 m²',bed:'2 King beds',price:950,photo:'1618773928121-c32242e63f39',pos:'center',amen:['Private dining','Panoramic view','Spa bath']}];
export const dishes=[
{name:'Saffron Risotto',desc:'Aged rice, saffron, parmesan crisp.',photo:'1504674900247-0877df9cc836'},
{name:'Seared Sea Bass',desc:'Citrus beurre blanc, garden herbs.',photo:'1555939594-58d7cb561ad1'},
{name:'Chef’s Tasting Table',desc:'Seven seasonal courses.',photo:'1414235077428-338989a2e8c0'}];
export const experiences=[
['Infinity Pool','1566073771259-6a8506099945','Heated pool with sunset loungers.'],
['Spa & Wellness','1540555700478-4be289fbecef','Treatments, steam and quiet rooms.'],
['Fitness Centre','1534438327276-14e5300c3a48','Open 24 hours with trainers on request.'],
['Fine Dining','1517248135467-4c7edcad34c4','Three restaurants and a lobby bar.'],
['Banquets & Events','1519167758481-83f550bb49b3','Ballroom for up to 300 guests.'],
['Gardens','1520250497591-112f2f40a3f4','Walking paths and private cabanas.'],
['Room Service','1631049307264-da0ec9d70304','In-room dining around the clock.'],
['Free Wi-Fi & Parking','1551882547-ff40c63fe5fa','Fast Wi-Fi and valet parking.'],
['Family Experiences','1566073771259-6a8506099945','Kids’ club and family suites.']];
export const gallery=[
['Exterior','1542314831-068cd1dbfeeb','3:2'],['Rooms','1631049307264-da0ec9d70304','4:5'],['Dining','1414235077428-338989a2e8c0','1:1'],
['Pool','1566073771259-6a8506099945','3:2'],['Rooms','1590490360182-c33d57733427','3:2'],['Dining','1504674900247-0877df9cc836','4:5'],
['Spa','1540555700478-4be289fbecef','1:1'],['Interiors','1551882547-ff40c63fe5fa','4:5'],['Events','1519167758481-83f550bb49b3','3:2'],
['Pool','1520250497591-112f2f40a3f4','1:1'],['Rooms','1618773928121-c32242e63f39','4:5'],['Dining','1555939594-58d7cb561ad1','3:2']];
export const reviews=[['A calm, beautifully run stay.','Demo guest A'],['The suite felt like a private home.','Demo guest B'],['Dinner alone was worth the trip.','Demo guest C']];
