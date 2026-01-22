import os
import psutil
import platform
from datetime import datetime
import json
import time

def get_size(bytes, suffix="B"):
    """
    Scale bytes to its proper format
    e.g:
        1253656 => '1.20MB'
        1253656678 => '1.17GB'
    """
    factor = 1024
    for unit in ["", "K", "M", "G", "T", "P"]:
        if bytes < factor:
            return f"{bytes:.2f}{unit}{suffix}"
        bytes /= factor
def refresh1():
    nl= " <br> "
    uname = platform.uname()
    strings=""
    #print(f"Total CPU Usage: {psutil.cpu_percent()}%")
    #strings=(strings+"="*10+ "System Information"+"="*10+nl)
    cpupercent=psutil.cpu_percent()
    #strings=(strings+(f"Total CPU Usage: {cpupercent}%")+nl)
    #strings=(strings+(f"Total CPU Usage: {psutil.cpu_percent()}%")+nl)
    arrcore=[]
    for i, percentage in enumerate(psutil.cpu_percent(percpu=True, interval=1)):
        #print(f"Core {i}: {percentage}%")
        arrcore.append(percentage)


    
    # Memory Information
    #print("="*10, "Memory Information", "="*10)
    # get the memory details
    svmem = psutil.virtual_memory()
    #print(f"Total: {get_size(svmem.total)}")        
    #print(f"Used: {get_size(svmem.used)}")
    #print(f"Percentage: {svmem.percent}%")
    #print("="*5, "SWAP", "="*5)
    #strings=(strings+"="*10+ "Memory"+"="*10+nl)
    #strings=(strings+(f"Total: {get_size(svmem.total)}")+nl)
    #strings=(strings+(f"Used: {get_size(svmem.used)}")+nl)
    #strings=(strings+(f"Percentage: {svmem.percent}%")+nl)
    mempercent=svmem.percent
    memtotal=get_size(svmem.total)
    memused=get_size(svmem.used)
    #strings=(strings+("="*5+ "SWAP"+ "="*5)+nl)

    #print(psutil.disk_usage(os.getcwd()) )
    # get the swap memory details (if exists)
    swap = psutil.swap_memory()
    #print(f"Total: {get_size(swap.total)}")
    #print(f"Used: {get_size(swap.used)}")
    #print(f"Percentage: {swap.percent}%")
    #strings=(strings+(f"Total: {get_size(swap.total)}")+nl)
    #strings=(strings+(f"Used: {get_size(swap.used)}")+nl)
    #strings=(strings+(f"Percentage: {swap.percent}%")+nl)
    swapused=get_size(swap.used)
    swaptotal=get_size(swap.total)
    swappercent=swap.percent
    
    
    # Disk Information
    #print("="*10, "Disk Information", "="*10)
    #print("Partitions and Usage:")
    strings=(strings+("="*10+ "Disk Information"+ "="*10)+nl)
    
    # get all disk partitions
    partitions = psutil.disk_partitions()
    for partition in partitions:
        #print(f"=== Device: {partition.device} ===")
        strings=(strings+(f"Device: {partition.device}")+nl)
        try:
            partition_usage = psutil.disk_usage(partition.mountpoint)
        except PermissionError:

            continue

        #print(f"Percentage: {partition_usage.percent}%")
        strings=(strings+(f"Percentage: {partition_usage.percent}%")+nl)
        strings=(strings+("====")+nl)
    dictionary = {
    "swapused":swapused,
    "swaptotal":swaptotal,
    "memused":memused,
    "memtotal":memtotal,    
    "cpupercent":cpupercent,
    "mempercent":mempercent,
    "swappercent":swappercent ,
    "cores":arrcore,
    "messagetext":strings
    
    }
    json_object = json.dumps(dictionary, indent=4)
    with open("websitetaskmanager\message.dll", "w") as outfile:
        outfile.write(json_object)
    #print(strings)

while True :    
    time.sleep(0.5)
    
    refresh1()

