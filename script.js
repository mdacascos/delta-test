 const chart = Highcharts.chart('container', {
              chart: {
                type: 'spline'
            },
            title: { text: '' },
            series: [{
                data: [0, 1, 2, 3, 2, 1, 3]
            }]
        });
        document.addEventListener("DOMContentLoaded", ()=>{

            const lines = document.querySelectorAll('tbody tr');
            const graph  = document.querySelector('.graph');
            graph.style.height = "0px";
            lines.forEach(el=>{
                el.addEventListener("click", ()=>{
                    
                    if(!el.classList.contains("picked-tr")) {
                        lines.forEach(item => item.classList.remove('picked-tr'));
                        el.classList.add("picked-tr");
                    }

                        const raw = el.dataset.coor;       
                        const arr = raw.split(",").map(n => Number(n)); 

                        chart.series[0].setData(arr, true);


                        graph.classList.remove("open");  // скрываем старое положение

                        // Даем CSS успеть применить изменения
                        setTimeout(() => {
                            // перенос под выбранный tr
                            el.insertAdjacentElement("afterend", graph);

                            const newHeight = graph.scrollHeight;

                            graph.style.height = "0px";

                            requestAnimationFrame(() => {
                                graph.style.height = newHeight + "px";
                                graph.classList.add("open");
                            });

                            setTimeout(() => {
                                graph.style.height = "auto";
                            }, 700);

                        }, 50);

                })
            })
        })