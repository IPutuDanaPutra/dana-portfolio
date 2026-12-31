// Photographs a page in WebKit, the engine of Safari, on a Mac without Xcode: what headless Chrome cannot tell about Safari.
//   clang -fobjc-arc -framework WebKit -framework AppKit docs/tools/webkit-shots.m -o /tmp/webkit-shots
//   /tmp/webkit-shots <url> <width> <height> <output prefix> "<ms>:<js>"...   runs the js, waits, takes a picture; per step
// INIT="<js>" runs before the page does.
// It photographs its own window: takeSnapshot draws neither backdrop blur nor hidden backs of 3D pieces. It waits for the guest of the season (lib/season.ts) first.
#import <WebKit/WebKit.h>
#import <AppKit/AppKit.h>
#include <dlfcn.h>
static void pump(double s){[[NSRunLoop mainRunLoop] runUntilDate:[NSDate dateWithTimeIntervalSinceNow:s]];}
int main(int n,char**a){@autoreleasepool{
 [NSApplication sharedApplication]; [NSApp setActivationPolicy:NSApplicationActivationPolicyAccessory];
 double w=atof(a[2]),h=atof(a[3]); WKWebViewConfiguration*c=[WKWebViewConfiguration new]; c.websiteDataStore=[WKWebsiteDataStore nonPersistentDataStore];
 if(getenv("INIT"))[c.userContentController addUserScript:[[WKUserScript alloc]initWithSource:@(getenv("INIT")) injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
 WKWebView*v=[[WKWebView alloc]initWithFrame:NSMakeRect(0,0,w,h) configuration:c];
 NSWindow*win=[[NSWindow alloc]initWithContentRect:v.frame styleMask:0 backing:NSBackingStoreBuffered defer:NO]; win.contentView=v; [win setFrameOrigin:NSMakePoint(40,40)]; [win orderFrontRegardless];
 [v loadRequest:[NSURLRequest requestWithURL:[NSURL URLWithString:@(a[1])]]];
 __block BOOL up=NO; for(int k=0;k<300&&!up;k++){pump(.1);[v evaluateJavaScript:@"!!document.querySelector('dana-mailbox, dana-new-year')?.shadowRoot.querySelector('#surface, button[aria-label]')" completionHandler:^(id o,NSError*e){up=[o respondsToSelector:@selector(boolValue)]&&[o boolValue];}];}
 for(int i=5;i<n;i++){NSString*s=@(a[i]); NSRange r=[s rangeOfString:@":"]; double ms=[[s substringToIndex:r.location]doubleValue]; NSString*js=[s substringFromIndex:r.location+1]; __block BOOL done=js.length==0;
  if(js.length)[v evaluateJavaScript:js completionHandler:^(id o,NSError*e){ if(e||o)printf("%d %s\n",i-5,[[(e?:o) description]UTF8String]); done=YES;}];
  while(!done)pump(.02); pump(ms/1000); done=NO;
  { static CGImageRef(*cap)(CGRect,uint32_t,uint32_t,uint32_t); if(!cap)cap=dlsym(RTLD_DEFAULT,"CGWindowListCreateImage");
    CGImageRef g=cap(CGRectNull,1<<3,(uint32_t)win.windowNumber,1<<0); if(g){[[[[NSBitmapImageRep alloc]initWithCGImage:g] representationUsingType:NSBitmapImageFileTypePNG properties:@{}]writeToFile:[NSString stringWithFormat:@"%s-%02d.png",a[4],i-5] atomically:YES]; CGImageRelease(g);} else puts("no picture"); done=YES; }
  while(!done)pump(.02);} } return 0;}
