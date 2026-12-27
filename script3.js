import asyncio
from whatsapp_web import Client, Message

TARGET_NUMBER = "94763675782"  # ඔබට වාර්තා කිරීමට අවශ්‍ය අංකය මෙහි ඇතුළත් කරන්න (947... වන ආකාරයට)
REPORT_COUNT = 100            # වාර්තා කිරීම් ගණන

async def report_target(client: Client, target: str):
    print(f"[*] වාර්තා කිරීම ආරම්භ කරයි: {target}")
    
    for i in range(REPORT_COUNT):
        try:
            # WhatsApp වෙත 'Report Spam' ක්‍රියාකාරිත්වය සිදු කිරීම
            # මෙය සාමාන්‍යයෙන් 'Chat' වස්තුව හරහා සිදු කෙරේ
            chat = await client.get_chat_by_id(f"{target}@c.us")
            
            # Report ක්‍රියාවලිය (මෙය WhatsApp Web හි 'Report' බොත්තම තබාගෙන සිදු කරන පරිදි)
            # සටහන: whatsapp-web.js හි 'report' ක්‍රමය සෘජුවම ඇති නිසා එය භාවිතා කරයි
            await chat.report_spam()
            
            print(f"[+] වාර්තා කිරීම සාර්ථකයි ({i+1}/{REPORT_COUNT})")
            
            # වේගවත් වාර්තා වලදී අගුණය නැති වීම වැළැක්වීමට කුඩා විරාමයක්
            await asyncio.sleep(2)
            
        except Exception as e:
            print(f"[-] දෝෂය: {e}")
            break

async def main():
    client = Client()
    await client.wait_ready()
    print("බොට් සක්‍රියයි. ආරම්භ කරමු...")
    
    await report_target(client, TARGET_NUMBER)
    print("වාර්තා කිරීම නිම විය.")

if name == "main":
    asyncio.run(main())
