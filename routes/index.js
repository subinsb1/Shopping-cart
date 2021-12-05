var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  let products=[
    {
      name:"iphone11",
      category:"mobile",
      description:"this is a good product",
      Image:"https://i1.wp.com/5gtechnologyhub.com/wp-content/uploads/2019/09/5G-MOBILES-1.jpg"
    },
    {
      name:"oppo",
      category:"mobile",
      description:"this is a good product",
      Image:"https://th.bing.com/th/id/OIP.Z0q5DL0mYBdQjXjxa_9_FAHaEK?pid=ImgDet&w=696&h=392&rs=1"   },
    {
      name:"vivo",
      category:"mobile",
      description:"this is a good product",
      Image:"https://th.bing.com/th/id/R.406c238afb47c3e6154bfbfbcf0bc164?rik=bVAIumC4g11OKw&riu=http%3a%2f%2fwww.cellularcountry.com%2fimages%2fHTC_HD7_Windows_Smartphone_-_Unlocked_GSM_-_Black_52736_04.jpg&ehk=Wkzzizws0kght%2fC3n5K3QXREYoKWdsjMJBmfTyLelM8%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      name:"poco",
      category:"mobile",
      description:"this is a good product",
      Image:"https://th.bing.com/th/id/OIP.Zomelt8Txk0ikYk8kieC8AHaHa?pid=ImgDet&w=1500&h=1500&rs=1",
    }
  ]
  res.render('index', { products });
});

module.exports = router;
