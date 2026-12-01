/* 
dataSource.js
Place for all filepaths, ready for import across modules
*/


// Ensure date matches new files for BOTH time series data and summary-history data 
const update_date = "2026.11.30";


/* ----------------------------------- 
FILES TIMES SERIES DATA FOR CHLORIDE AND PRODUCTION FOR ALL WELLS PER BASIN 
> Import this constant into main.js script
> JSON file format is an array of objects, each object containing basin name, full file path, and color code on map 
----------------------------------- */
 
const basins = [
	{
		"name": "Machanao",
		"data":	"./static/data/CPDBMachanaoDOW2026.11.30.json",
		"color": "#7A8EF5",
	},
	{
		"name": "Upi",
		"data":	"./static/data/CPDBUpiDOW2026.11.30.json",
		"color": "blue",
	},
	{
		"name": "Mangilao",
		"data":	"./static/data/CPDBMangilaoDOW2026.11.30.json",
		"color": "red",
	},
	{
		"name": "Finagua'yok",
		"data": "./static/data/CPDBFinagua'yokDOW2026.11.30.json",
		"color": "green",
	},
	{
		"name": "Hagåtña",
		"data": "./static/data/CPDBHagåtñaDOW2026.11.30.json",
        "color": "#FFAA00",
	},
	{
		"name": "Yigo-Tumon",
		"data":	"./static/data/CPDBTomhomDOW2026.11.30.json",
        "color": "#73DFFF",
	},
];


/* ----------------------------------- 
FILES FOR SUMMARY-HISTORY TABLE
----------------------------------- */


// Update this constant with the latest date in the format yyyy.mm.dd
// This gets called in Summary.js in the getSummaryHistoryData() function 
const sum_hist_path = `./static/data/cp_sum_hist_${update_date}.json`;

export { basins, sum_hist_path }