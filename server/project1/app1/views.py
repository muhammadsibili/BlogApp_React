from django.shortcuts import render
from app1.serializers import UserSerializer,ProfileSerializer,PostSerializer,CommentSerializer
from rest_framework.viewsets import ModelViewSet
from django.contrib.auth.models import User
from rest_framework.response import Response
from app1.models import ProfileModel,PostModel,CommentModel
from rest_framework import authentication,permissions
from rest_framework.decorators import action,api_view,authentication_classes,permission_classes
from rest_framework_simplejwt import authentication as simplejwt_auth
# Create your views here.

#using an another method called api view to get a paricular id

@api_view(["GET"])
@authentication_classes([authentication.TokenAuthentication])
@permission_classes([permissions.IsAuthenticated])
def getdata(request,*args,**kwargs):
    user=request.user
    return Response({"id":user.id,"username":user.username})



class UserView(ModelViewSet):
    queryset=User.objects.all()
    serializer_class=UserSerializer

    def create(self, request, *args, **kwargs):
        serializer=UserSerializer(data=request.data)
        if serializer.is_valid():
            User.objects.create_user(**serializer.validated_data)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
        
    @action(methods=['GET'],detail=False,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    def post_list(self,request,*args,**kwargs):
        user=request.user
        all_post=PostModel.objects.filter(user=user)
        serializer=PostSerializer(all_post,many=True)
        return Response(data=serializer.data)
    @action(methods=['GET'],detail=True)
    def get_userprofile(self,request,*args,**kwargs):
        user=User.objects.get(id=kwargs.get('pk'))
        profile=ProfileModel.objects.get(user=user)
        serializer=ProfileSerializer(profile)
        return Response(data=serializer.data)

        
class ProfileView(ModelViewSet):
    serializer_class=ProfileSerializer
    queryset=ProfileModel.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        return super().perform_create(serializer)
    

    @action(methods=['POST'],detail=True)
    def add_follower(self,request,*args,**kwargs):
        profile_to_follow=ProfileModel.objects.get(id=kwargs.get("pk"))
        user_following=request.user
        profile_to_follow.followers.add(user_following)
        return Response({'msg':'followed'})
    
    @action(methods=['GET'],detail=True)
    def list_follower(self,request,*args,**kwargs):
        profile=ProfileModel.objects.get(id=kwargs.get("pk"))
        followers_list=profile.followers.all()
        serializer=UserSerializer(followers_list,many=True)
        return Response(data=serializer.data)
    @action(methods=['DELETE'],detail=True)
    def unfollow(self,request,*args,**kwargs):
        profile=ProfileModel.objects.get(id=kwargs.get("pk"))
        user=request.user
        profile.followers.remove(user)
        return Response({'msg':'unfollowed'})


    
    
class PostView(ModelViewSet):
    queryset=PostModel.objects.all()
    serializer_class=PostSerializer

    authentication_classes=[authentication.TokenAuthentication]
    # here we are using the jwt authentication
    
    # authentication_classes=[simplejwt_auth.JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        return super().perform_create(serializer)
    
    @action(methods=['POST'],detail=True)
    def add_like(self,request,*args,**kwargs):
        post_to_like=PostModel.objects.get(id=kwargs.get("pk"))
        user=request.user
        post_to_like.likes.add(user)
        return Response({'msg':'liked'})
    
    @action(methods=['POST'],detail=True)
    def add_comment(self,request,*args,**kwargs):
        post_to_comment=PostModel.objects.get(id=kwargs.get("pk"))
        user=request.user
        serializer=CommentSerializer(data=request.data)
        if serializer.is_valid():
            CommentModel.objects.create(**serializer.validated_data,user=user,post=post_to_comment)
            return Response(data=serializer.data)
        
    @action(methods=['GET'],detail=True)   
    def comments_list(self,request,*args,**kwargs):
        post=PostModel.objects.get(id=kwargs.get("pk"))
        comments=CommentModel.objects.filter(post=post)
        serializer=CommentSerializer(comments,many=True)
        return Response(data=serializer.data)

class CommentView(ModelViewSet):
    queryset=CommentModel.objects.all()
    serializer_class=CommentSerializer

            



